'use client';

import { useState } from 'react';
import { Button, Card, CardHeader, CardContent } from '@autamedica/core';

export default function AdminDashboard() {
  const [stats] = useState({
    totalUsers: 15420,
    activePatients: 12340,
    activeDoctors: 1250,
    activeCompanies: 185,
    todayAppointments: 342,
    monthlyRevenue: 125000
  });

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            🏥 Autamedica Admin Portal
          </h1>
          <p className="text-xl text-white opacity-90">
            Panel de administración de la plataforma de salud
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
            <CardHeader>
              <h3 className="text-lg font-semibold text-white">👥 Usuarios Totales</h3>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">{stats.totalUsers.toLocaleString()}</p>
              <p className="text-green-300 text-sm">+12% este mes</p>
            </CardContent>
          </Card>

          <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
            <CardHeader>
              <h3 className="text-lg font-semibold text-white">🩺 Médicos Activos</h3>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">{stats.activeDoctors.toLocaleString()}</p>
              <p className="text-blue-300 text-sm">85% disponibilidad</p>
            </CardContent>
          </Card>

          <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
            <CardHeader>
              <h3 className="text-lg font-semibold text-white">🏢 Empresas</h3>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">{stats.activeCompanies}</p>
              <p className="text-purple-300 text-sm">12K empleados</p>
            </CardContent>
          </Card>

          <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
            <CardHeader>
              <h3 className="text-lg font-semibold text-white">📅 Citas Hoy</h3>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">{stats.todayAppointments}</p>
              <p className="text-yellow-300 text-sm">92% completadas</p>
            </CardContent>
          </Card>

          <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
            <CardHeader>
              <h3 className="text-lg font-semibold text-white">💰 Revenue Mensual</h3>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">${stats.monthlyRevenue.toLocaleString()}</p>
              <p className="text-green-300 text-sm">+8% vs mes anterior</p>
            </CardContent>
          </Card>

          <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
            <CardHeader>
              <h3 className="text-lg font-semibold text-white">🚀 Plataforma</h3>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-400">Operacional</p>
              <p className="text-white text-sm">99.9% uptime</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
            <CardHeader>
              <h3 className="text-xl font-semibold text-white">⚡ Acciones Rápidas</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="ghost">
                👤 Gestionar Usuarios
              </Button>
              <Button className="w-full justify-start" variant="ghost">
                🏥 Configurar Centros Médicos
              </Button>
              <Button className="w-full justify-start" variant="ghost">
                📊 Ver Analytics Completos
              </Button>
              <Button className="w-full justify-start" variant="ghost">
                🔧 Configuración del Sistema
              </Button>
              <Button className="w-full justify-start" variant="ghost">
                📋 Reportes de Compliance
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
            <CardHeader>
              <h3 className="text-xl font-semibold text-white">🚨 Alertas del Sistema</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-green-500 bg-opacity-20 rounded-lg border border-green-400 border-opacity-30">
                <p className="text-green-300 font-semibold">✅ Backup completado</p>
                <p className="text-white text-sm opacity-80">Hace 2 horas</p>
              </div>
              <div className="p-3 bg-yellow-500 bg-opacity-20 rounded-lg border border-yellow-400 border-opacity-30">
                <p className="text-yellow-300 font-semibold">⚠️ Uso CPU alto en web-app</p>
                <p className="text-white text-sm opacity-80">85% - Monitorear</p>
              </div>
              <div className="p-3 bg-blue-500 bg-opacity-20 rounded-lg border border-blue-400 border-opacity-30">
                <p className="text-blue-300 font-semibold">ℹ️ Actualización disponible</p>
                <p className="text-white text-sm opacity-80">@autamedica/core v0.1.1</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-white opacity-60 text-sm">
            Autamedica Healthcare Platform - Admin Panel v0.1.0
          </p>
        </div>
      </div>
    </div>
  );
}