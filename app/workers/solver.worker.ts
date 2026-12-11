// All computation stays on the device, isolated from rendering and input.
// @ts-ignore Vendored MIT engine; source revision and license in CREDITS.md.
import min2phase from '../lib/vendor/min2phase.js'
// @ts-ignore Shared, independently tested sticker model.
import model from '../lib/cube-model.js'
// @ts-ignore Shared geometry and strict legal-state validation.
import { toState } from '../lib/diagram.js'
// @ts-ignore Shared pure JS validation.
import { validateCube, faceString } from '../lib/solver-state.js'

self.onmessage = async ({data}) => {
  try {
    const error = validateCube(data.faces)
    if(error) throw new Error(error)
    const input = faceString(data.faces)
    self.postMessage({type:'preparing'})
    min2phase.initFull()
    self.postMessage({type:'searching'})
    const search = new min2phase.Search()
    let result = search.solution(input,20,100000,0,0) as string
    while(result==='Error 8') {
      await new Promise(resolve=>setTimeout(resolve,0))
      result=search.next(100000,0,0) as string
    }
    if(result.startsWith('Error')) throw new Error('The 20-move search could not finish. Please try again.')
    const moves = result.trim().split(/\s+/).filter(Boolean)
    if(moves.length>20 || moves.some((m:string)=>! /^[URFDLB](?:2|')?$/.test(m))) throw new Error('The solution did not meet the 20-move limit. Please try again.')
    if(!model.inspect(model.apply(toState(data.faces),moves.join(' '))).solved) throw new Error('The solution failed verification. Recheck the input and try again.')
    self.postMessage({type:'solution',moves})
  } catch(error) {
    self.postMessage({type:'error',message:error instanceof Error?error.message:'The solver could not finish. Please try again.'})
  }
}
