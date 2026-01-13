import { TrendingUp, TrendingDown, Package, ShoppingCart, Users, Euro, AlertCircle } from 'lucide-react';
import { orders, orderStats } from '../data/orders';
import { products } from '../data/products';
import { customers } from '../data/customers';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DashboardPageProps {
  onNavigate: (page: string) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  // KPI calculations
  const totalRevenue = orderStats.totalRevenue;
  const avgOrderValue = orderStats.averageOrderValue;
  const totalProducts = products.length;
  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock < 20).length;
  const outOfStockProducts = products.filter(p => p.stock === 0).length;
  const totalCustomers = customers.length;

  // Revenue trend (ultimi 6 mesi simulati)
  const revenueTrend = [
    { month: 'Ago', revenue: 18500 },
    { month: 'Set', revenue: 22300 },
    { month: 'Ott', revenue: 19800 },
    { month: 'Nov', revenue: 25400 },
    { month: 'Dic', revenue: 28900 },
    { month: 'Gen', revenue: totalRevenue }
  ];

  // Ordini per stato
  const ordersByStatus = [
    { name: 'In attesa', value: orderStats.pending, color: '#f59e0b' },
    { name: 'In lavorazione', value: orderStats.processing, color: '#3b82f6' },
    { name: 'Completati', value: orderStats.completed, color: '#10b981' },
    { name: 'Spediti', value: orderStats.shipped, color: '#6366f1' }
  ];

  // Prodotti più venduti
  const topProducts = [
    { name: 'FrameLESS TCT', sales: 45, revenue: 11025 },
    { name: 'LIGHT 60', sales: 125, revenue: 3875 },
    { name: 'Telaio TP Minimal', sales: 32, revenue: 6336 },
    { name: 'Z10', sales: 180, revenue: 4050 },
    { name: 'PIVOT', sales: 12, revenue: 4668 }
  ];

  // Vendite per categoria
  const salesByCategory = [
    { category: 'Telai', value: 45, color: '#1f2937' },
    { category: 'Battiscopa', value: 35, color: '#4b5563' },
    { category: 'Fughe', value: 12, color: '#6b7280' },
    { category: 'Accessori', value: 8, color: '#9ca3af' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard Gestionale</h1>
          <p className="text-gray-600">Panoramica attività e KPI</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Revenue */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Fatturato Totale
              </CardTitle>
              <Euro className="w-5 h-5 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                €{totalRevenue.toLocaleString('it-IT', { minimumFractionDigits: 2 })}
              </div>
              <div className="flex items-center text-sm">
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">+12.5%</span>
                <span className="text-gray-600 ml-1">vs mese scorso</span>
              </div>
            </CardContent>
          </Card>

          {/* Orders */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Ordini Totali
              </CardTitle>
              <ShoppingCart className="w-5 h-5 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {orderStats.total}
              </div>
              <div className="flex items-center text-sm">
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">+8.2%</span>
                <span className="text-gray-600 ml-1">vs mese scorso</span>
              </div>
            </CardContent>
          </Card>

          {/* Avg Order Value */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Valore Medio Ordine
              </CardTitle>
              <Package className="w-5 h-5 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                €{avgOrderValue.toLocaleString('it-IT', { minimumFractionDigits: 2 })}
              </div>
              <div className="flex items-center text-sm">
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">+4.1%</span>
                <span className="text-gray-600 ml-1">vs mese scorso</span>
              </div>
            </CardContent>
          </Card>

          {/* Customers */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Clienti Attivi
              </CardTitle>
              <Users className="w-5 h-5 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {totalCustomers}
              </div>
              <div className="flex items-center text-sm">
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">+3</span>
                <span className="text-gray-600 ml-1">questo mese</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts */}
        {(lowStockProducts > 0 || outOfStockProducts > 0) && (
          <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {lowStockProducts > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-semibold text-orange-900 mb-1">
                    {lowStockProducts} prodotti con scorte basse
                  </div>
                  <div className="text-sm text-orange-800">
                    Alcuni prodotti hanno meno di 20 pezzi in magazzino
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('inventory')}
                  className="text-sm font-medium text-orange-600 hover:text-orange-700 whitespace-nowrap"
                >
                  Visualizza →
                </button>
              </div>
            )}
            {outOfStockProducts > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-semibold text-red-900 mb-1">
                    {outOfStockProducts} prodotti esauriti
                  </div>
                  <div className="text-sm text-red-800">
                    Alcuni prodotti non sono disponibili in magazzino
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('inventory')}
                  className="text-sm font-medium text-red-600 hover:text-red-700 whitespace-nowrap"
                >
                  Visualizza →
                </button>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Andamento Fatturato</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => `€${value.toLocaleString('it-IT')}`}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#000000"
                    strokeWidth={2}
                    dot={{ fill: '#000000', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Orders by Status */}
          <Card>
            <CardHeader>
              <CardTitle>Stato Ordini</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={ordersByStatus}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {ordersByStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Products */}
          <Card>
            <CardHeader>
              <CardTitle>Prodotti Più Venduti</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-semibold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{product.name}</div>
                      <div className="text-sm text-gray-600">
                        {product.sales} vendite
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        €{product.revenue.toLocaleString('it-IT')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sales by Category */}
          <Card>
            <CardHeader>
              <CardTitle>Vendite per Categoria</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesByCategory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="category" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => `${value}%`}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {salesByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Orders */}
        <Card className="mt-8">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Ordini Recenti</CardTitle>
            <button
              onClick={() => onNavigate('orders')}
              className="text-sm font-medium text-gray-600 hover:text-black"
            >
              Vedi tutti →
            </button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0"
                >
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">
                      {order.orderNumber}
                    </div>
                    <div className="text-sm text-gray-600">
                      {order.customer.company} • {order.date}
                    </div>
                  </div>
                  <Badge
                    variant={
                      order.status === 'shipped'
                        ? 'default'
                        : order.status === 'completed'
                        ? 'default'
                        : order.status === 'processing'
                        ? 'default'
                        : 'secondary'
                    }
                    className={
                      order.status === 'shipped'
                        ? 'bg-indigo-100 text-indigo-800'
                        : order.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : order.status === 'processing'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-orange-100 text-orange-800'
                    }
                  >
                    {order.status === 'pending'
                      ? 'In attesa'
                      : order.status === 'processing'
                      ? 'In lavorazione'
                      : order.status === 'completed'
                      ? 'Completato'
                      : 'Spedito'}
                  </Badge>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">
                      €{order.total.toLocaleString('it-IT', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
