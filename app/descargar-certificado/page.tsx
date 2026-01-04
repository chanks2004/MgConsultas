'use client'

import { useState } from 'react'
import CertificateGenerator from '@/components/CertificateGenerator'

export default function DescargarCertificado() {
  const [formData, setFormData] = useState({
    nombreAlumno: '',
    nombreCurso: '',
    horas: '',
    fecha: new Date().toLocaleDateString('es-MX', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  })

  const [showCertificate, setShowCertificate] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.nombreAlumno && formData.nombreCurso && formData.horas) {
      setShowCertificate(true)
    }
  }

  if (showCertificate) {
    return (
      <div className="section-container">
        <CertificateGenerator data={formData} />
        <div className="mt-6 text-center">
          <button
            onClick={() => setShowCertificate(false)}
            className="btn-secondary"
          >
            Generar otro certificado
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="section-container">
          <h1 className="heading-1 text-white mb-4">Descargar Certificado</h1>
          <p className="text-xl text-red-50">
            Genera tu certificado de finalización
          </p>
        </div>
      </section>

      <section className="section-container">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="heading-2 mb-6">Información del certificado</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nombreAlumno" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre completo del alumno *
                </label>
                <input
                  type="text"
                  id="nombreAlumno"
                  required
                  value={formData.nombreAlumno}
                  onChange={(e) => setFormData({ ...formData, nombreAlumno: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label htmlFor="nombreCurso" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del curso *
                </label>
                <input
                  type="text"
                  id="nombreCurso"
                  required
                  value={formData.nombreCurso}
                  onChange={(e) => setFormData({ ...formData, nombreCurso: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label htmlFor="horas" className="block text-sm font-medium text-gray-700 mb-2">
                  Horas de capacitación *
                </label>
                <input
                  type="text"
                  id="horas"
                  required
                  value={formData.horas}
                  onChange={(e) => setFormData({ ...formData, horas: e.target.value })}
                  placeholder="Ej: 20 horas"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label htmlFor="fecha" className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha de finalización
                </label>
                <input
                  type="text"
                  id="fecha"
                  value={formData.fecha}
                  onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Generar certificado
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

