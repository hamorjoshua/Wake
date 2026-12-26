import { showCheck } from './frame/check.ts'
import { start } from './frame/start.ts'
import './style.css'

start()

// The game goes here. Until there is one, this page reports what the frame is doing.
showCheck(document.querySelector('main')!)
