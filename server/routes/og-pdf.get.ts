import { pdfPage } from '../utils/pdf-page'

export default defineEventHandler(event => pdfPage(event, 'original'))
