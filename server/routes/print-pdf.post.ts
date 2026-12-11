import { pdfSignIn } from '../utils/pdf-page'

export default defineEventHandler(event => pdfSignIn(event, '/print-pdf'))
