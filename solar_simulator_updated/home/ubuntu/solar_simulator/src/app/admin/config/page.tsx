'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface ConfigValues {
  custoPorKwp: number;
  custoInstalacao: number;
  tarifaEnergiaReaisPorKwh: number;
  taxaJurosMensalFinanciamento: number;
}

export default function AdminConfigPage() {
  const [values, setValues] = useState<ConfigValues>({
    custoPorKwp: 5000,
    custoInstalacao: 0,
    tarifaEnergiaReaisPorKwh: 1.00,
    taxaJurosMensalFinanciamento: 0.018
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Verificar se já está autenticado
    const auth = localStorage.getItem('admin_auth');
    if (auth === 'authenticated') {
      setIsAuthenticated(true);
      loadCurrentValues();
    }
  }, []);

  const handleAuth = () => {
    // Senha simples para acesso (pode ser alterada conforme necessário)
    if (password === 'rafer2024') {
      setIsAuthenticated(true);
      localStorage.setItem('admin_auth', 'authenticated');
      loadCurrentValues();
    } else {
      setMessage({ type: 'error', text: 'Senha incorreta!' });
    }
  };

  const loadCurrentValues = async () => {
    try {
      const response = await fetch('/api/admin/config');
      if (response.ok) {
        const data = await response.json();
        setValues(data);
      }
    } catch (error) {
      console.error('Erro ao carregar configurações:', error);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/admin/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Configurações salvas com sucesso!' });
      } else {
        throw new Error('Erro ao salvar configurações');
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Erro ao salvar configurações. Tente novamente.' });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof ConfigValues, value: string) => {
    const numericValue = parseFloat(value) || 0;
    setValues(prev => ({
      ...prev,
      [field]: numericValue
    }));
  };

  const logout = () => {
    localStorage.removeItem('admin_auth');
    setIsAuthenticated(false);
    setPassword('');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#001A30] text-white flex items-center justify-center p-4">
        <div className="bg-white/5 rounded-lg p-8 w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 text-center">Acesso Administrativo</h1>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Senha de Acesso:
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                placeholder="Digite a senha"
                onKeyPress={(e) => e.key === 'Enter' && handleAuth()}
              />
            </div>
            
            <button
              onClick={handleAuth}
              className="w-full bg-[#FF910D] text-white py-3 rounded-lg font-medium hover:bg-[#FF910D]/90 transition-colors"
            >
              Entrar
            </button>
            
            {message && (
              <div className={`p-3 rounded-lg text-center ${
                message.type === 'success' 
                  ? 'bg-green-500/20 border border-green-500 text-green-300' 
                  : 'bg-red-500/20 border border-red-500 text-red-300'
              }`}>
                {message.text}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#001A30] text-white p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Configurações do Sistema</h1>
          <div className="flex gap-4">
            <button
              onClick={() => router.push('/admin')}
              className="bg-white/10 text-white px-4 py-2 rounded-lg hover:bg-white/20 transition-colors"
            >
              Ver Leads
            </button>
            <button
              onClick={logout}
              className="bg-red-500/20 text-red-300 px-4 py-2 rounded-lg hover:bg-red-500/30 transition-colors"
            >
              Sair
            </button>
          </div>
        </div>

        <div className="bg-white/5 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-6">Parâmetros de Cálculo</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="custoPorKwp" className="block text-sm font-medium mb-2">
                Custo por kWp (R$):
              </label>
              <input
                type="number"
                id="custoPorKwp"
                value={values.custoPorKwp}
                onChange={(e) => handleInputChange('custoPorKwp', e.target.value)}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white"
                step="100"
                min="0"
              />
              <p className="text-sm text-white/60 mt-1">
                Custo base por quilowatt-pico instalado
              </p>
            </div>

            <div>
              <label htmlFor="custoInstalacao" className="block text-sm font-medium mb-2">
                Custo de Instalação (R$):
              </label>
              <input
                type="number"
                id="custoInstalacao"
                value={values.custoInstalacao}
                onChange={(e) => handleInputChange('custoInstalacao', e.target.value)}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white"
                step="100"
                min="0"
              />
              <p className="text-sm text-white/60 mt-1">
                Custo fixo adicional de instalação
              </p>
            </div>

            <div>
              <label htmlFor="tarifaEnergiaReaisPorKwh" className="block text-sm font-medium mb-2">
                Tarifa de Energia (R$/kWh):
              </label>
              <input
                type="number"
                id="tarifaEnergiaReaisPorKwh"
                value={values.tarifaEnergiaReaisPorKwh}
                onChange={(e) => handleInputChange('tarifaEnergiaReaisPorKwh', e.target.value)}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white"
                step="0.01"
                min="0"
              />
              <p className="text-sm text-white/60 mt-1">
                Valor médio da tarifa de energia elétrica
              </p>
            </div>

            <div>
              <label htmlFor="taxaJurosMensalFinanciamento" className="block text-sm font-medium mb-2">
                Taxa de Juros Mensal (%):
              </label>
              <input
                type="number"
                id="taxaJurosMensalFinanciamento"
                value={(values.taxaJurosMensalFinanciamento * 100).toFixed(2)}
                onChange={(e) => handleInputChange('taxaJurosMensalFinanciamento', (parseFloat(e.target.value) / 100).toString())}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white"
                step="0.01"
                min="0"
              />
              <p className="text-sm text-white/60 mt-1">
                Taxa de juros mensal para financiamento
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={handleSave}
              disabled={loading}
              className="bg-[#FF910D] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#FF910D]/90 transition-colors disabled:opacity-50"
            >
              {loading ? 'Salvando...' : 'Salvar Configurações'}
            </button>
          </div>

          {message && (
            <div className={`mt-4 p-3 rounded-lg ${
              message.type === 'success' 
                ? 'bg-green-500/20 border border-green-500 text-green-300' 
                : 'bg-red-500/20 border border-red-500 text-red-300'
            }`}>
              {message.text}
            </div>
          )}
        </div>

        <div className="mt-8 bg-white/5 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Como Acessar Esta Página</h3>
          <p className="text-white/80 mb-2">
            Esta página de configurações não é visível para clientes. Para acessá-la:
          </p>
          <ol className="list-decimal list-inside text-white/80 space-y-1">
            <li>Acesse: <code className="bg-white/10 px-2 py-1 rounded text-[#FF910D]">seu-dominio.com/admin/config</code></li>
            <li>Digite a senha de administrador</li>
            <li>Configure os valores conforme necessário</li>
            <li>Clique em "Salvar Configurações"</li>
          </ol>
        </div>
      </div>
    </div>
  );
}

