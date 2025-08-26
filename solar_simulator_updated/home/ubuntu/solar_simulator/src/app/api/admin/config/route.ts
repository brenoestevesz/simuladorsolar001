import { NextRequest, NextResponse } from 'next/server';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const CONFIG_PATH = join(process.cwd(), 'src', 'config.json');

export async function GET() {
  try {
    const configData = readFileSync(CONFIG_PATH, 'utf8');
    const config = JSON.parse(configData);
    
    return NextResponse.json({
      custoPorKwp: config.calculo.custoPorKwp,
      custoInstalacao: config.calculo.custoInstalacao || 0,
      tarifaEnergiaReaisPorKwh: config.calculo.tarifaEnergiaReaisPorKwh,
      taxaJurosMensalFinanciamento: config.calculo.taxaJurosMensalFinanciamento
    });
  } catch (error) {
    console.error('Erro ao ler configurações:', error);
    return NextResponse.json(
      { error: 'Erro ao carregar configurações' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { custoPorKwp, custoInstalacao, tarifaEnergiaReaisPorKwh, taxaJurosMensalFinanciamento } = body;

    // Validar os dados
    if (typeof custoPorKwp !== 'number' || custoPorKwp < 0) {
      return NextResponse.json(
        { error: 'Custo por kWp deve ser um número positivo' },
        { status: 400 }
      );
    }

    if (typeof custoInstalacao !== 'number' || custoInstalacao < 0) {
      return NextResponse.json(
        { error: 'Custo de instalação deve ser um número positivo' },
        { status: 400 }
      );
    }

    if (typeof tarifaEnergiaReaisPorKwh !== 'number' || tarifaEnergiaReaisPorKwh <= 0) {
      return NextResponse.json(
        { error: 'Tarifa de energia deve ser um número positivo' },
        { status: 400 }
      );
    }

    if (typeof taxaJurosMensalFinanciamento !== 'number' || taxaJurosMensalFinanciamento < 0) {
      return NextResponse.json(
        { error: 'Taxa de juros deve ser um número positivo' },
        { status: 400 }
      );
    }

    // Ler o arquivo de configuração atual
    const configData = readFileSync(CONFIG_PATH, 'utf8');
    const config = JSON.parse(configData);

    // Atualizar os valores
    config.calculo.custoPorKwp = custoPorKwp;
    config.calculo.custoInstalacao = custoInstalacao;
    config.calculo.tarifaEnergiaReaisPorKwh = tarifaEnergiaReaisPorKwh;
    config.calculo.taxaJurosMensalFinanciamento = taxaJurosMensalFinanciamento;

    // Salvar o arquivo atualizado
    writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf8');

    return NextResponse.json({ 
      success: true, 
      message: 'Configurações atualizadas com sucesso' 
    });
  } catch (error) {
    console.error('Erro ao salvar configurações:', error);
    return NextResponse.json(
      { error: 'Erro ao salvar configurações' },
      { status: 500 }
    );
  }
}

