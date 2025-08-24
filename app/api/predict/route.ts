import { NextResponse } from 'next/server'
import { spawn } from 'child_process'
import path from 'path'

export const runtime = 'nodejs'

function runPython(scriptPath: string, input: any): Promise<{ code: number; stdout: string; stderr: string }> {
  const candidates: Array<{ exe: string; args: string[] }> =
    process.platform === 'win32'
      ? [
          { exe: 'python', args: [scriptPath] },
          { exe: 'py', args: ['-3', scriptPath] },
        ]
      : [
          { exe: 'python3', args: [scriptPath] },
          { exe: 'python', args: [scriptPath] },
        ]

  return new Promise((resolve) => {
    const tryNext = (idx: number) => {
      if (idx >= candidates.length) {
        return resolve({ code: 127, stdout: JSON.stringify({ error: 'python_not_found' }), stderr: '' })
      }
      const { exe, args } = candidates[idx]
      const child = spawn(exe, args, { stdio: ['pipe', 'pipe', 'pipe'] })
      const stdoutChunks: Buffer[] = []
      const stderrChunks: Buffer[] = []

      let started = false
      child.on('spawn', () => {
        started = true
        child.stdin.write(JSON.stringify(input))
        child.stdin.end()
      })

      child.stdout.on('data', (c) => stdoutChunks.push(Buffer.from(c)))
      child.stderr.on('data', (c) => stderrChunks.push(Buffer.from(c)))
      child.on('error', () => {
        if (!started) {
          // try next candidate
          tryNext(idx + 1)
        }
      })
      child.on('close', (code) => {
        if (!started) return
        resolve({
          code: code ?? 1,
          stdout: Buffer.concat(stdoutChunks).toString('utf8').trim(),
          stderr: Buffer.concat(stderrChunks).toString('utf8').trim(),
        })
      })
    }
    tryNext(0)
  })
}

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // Resolve python and script path
    const projectRoot = process.cwd()
    const scriptPath = path.join(projectRoot, 'alertmodel', 'predict.py')

    const { code, stdout, stderr } = await runPython(scriptPath, body)

    if (code !== 0) {
      let errorPayload: any
      try { errorPayload = JSON.parse(stdout) } catch { errorPayload = { error: 'python_error', detail: stdout || stderr } }
      return NextResponse.json(errorPayload, { status: 500 })
    }

    let data: any
    try {
      data = JSON.parse(stdout)
    } catch (e) {
      return NextResponse.json({ error: 'invalid_python_output', detail: stdout }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (e: any) {
    return NextResponse.json({ error: 'bad_request', detail: e?.message || String(e) }, { status: 400 })
  }
}

export async function GET() {
  // Batch mode for map: returns list of transformers with lat/lon and risk_score
  const projectRoot = process.cwd()
  const scriptPath = path.join(projectRoot, 'alertmodel', 'predict.py')
  const payload = { mode: 'batch', use_api: false, max_assets: 60 }
  const { code, stdout, stderr } = await runPython(scriptPath, payload)
  if (code !== 0) {
    let errorPayload: any
    try { errorPayload = JSON.parse(stdout) } catch { errorPayload = { error: 'python_error', detail: stdout || stderr } }
    return NextResponse.json(errorPayload, { status: 500 })
  }
  try {
    const data = JSON.parse(stdout)
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ error: 'invalid_python_output', detail: stdout }, { status: 500 })
  }
}


