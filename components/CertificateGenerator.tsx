'use client'

import { useRef } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import Logo from './Logo'

interface CertificateData {
  nombreAlumno: string
  nombreCurso: string
  horas: string
  fecha: string
}

export default function CertificateGenerator({ data }: { data: CertificateData }) {
  const certificateRef = useRef<HTMLDivElement>(null)

  const generatePDF = async () => {
    if (!certificateRef.current) return

    const canvas = await html2canvas(certificateRef.current, {
      scale: 2,
      useCORS: true,
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('landscape', 'mm', 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()
    const imgWidth = canvas.width
    const imgHeight = canvas.height
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
    const imgX = (pdfWidth - imgWidth * ratio) / 2
    const imgY = 0

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio)
    pdf.save(`certificado-${data.nombreCurso.replace(/\s+/g, '-').toLowerCase()}.pdf`)
  }

  return (
    <div>
      <div ref={certificateRef} className="certificate-template" style={{ display: 'none' }}>
        <div className="bg-white p-16 text-center" style={{ width: '1123px', height: '794px' }}>
          <div className="border-8 border-primary-600 h-full flex flex-col justify-center items-center p-12">
            <h1 className="text-6xl font-bold text-primary-600 mb-8">CERTIFICADO DE FINALIZACIÓN</h1>
            <p className="text-2xl mb-12">Se certifica que</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-12 border-b-4 border-primary-600 pb-4 px-8">
              {data.nombreAlumno}
            </h2>
            <p className="text-xl mb-8">
              ha completado exitosamente el curso
            </p>
            <h3 className="text-3xl font-semibold text-gray-800 mb-8">
              {data.nombreCurso}
            </h3>
            <div className="flex justify-between w-full mt-12 text-lg">
              <div>
                <p className="font-semibold">Duración: {data.horas}</p>
              </div>
              <div>
                <p className="font-semibold">Fecha: {data.fecha}</p>
              </div>
            </div>
            <div className="mt-16">
              <p className="text-sm text-gray-600 mb-2">
                Este es un certificado de finalización con fines educativos.
              </p>
              <p className="text-sm text-gray-600 mb-4">
                No es un certificado oficial gubernamental.
              </p>
              <div className="inline-block">
                <Logo variant="default" size="sm" showTagline={false} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
        <h2 className="heading-2 mb-4">Vista previa del certificado</h2>
        <div className="border-4 border-primary-600 p-8 bg-white text-center">
          <h1 className="text-3xl font-bold text-primary-600 mb-4">CERTIFICADO DE FINALIZACIÓN</h1>
          <p className="text-lg mb-6">Se certifica que</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-primary-600 pb-2">
            {data.nombreAlumno}
          </h2>
          <p className="mb-4">ha completado exitosamente el curso</p>
          <h3 className="text-xl font-semibold text-gray-800 mb-6">
            {data.nombreCurso}
          </h3>
          <div className="flex justify-between text-sm mb-6">
            <p>Duración: {data.horas}</p>
            <p>Fecha: {data.fecha}</p>
          </div>
          <div className="mt-8">
            <p className="text-xs text-gray-600 mb-1">
              Este es un certificado de finalización con fines educativos.
            </p>
            <p className="text-xs text-gray-600 mb-2">
              No es un certificado oficial gubernamental.
            </p>
            <div className="inline-block">
              <Logo variant="default" size="sm" showTagline={false} />
            </div>
          </div>
        </div>
      </div>

      <button onClick={generatePDF} className="btn-primary w-full">
        Descargar certificado en PDF
      </button>
    </div>
  )
}

