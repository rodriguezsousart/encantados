import { useEffect, useState } from 'react';
import { differenceInDays, parseISO, isTomorrow, isToday } from 'date-fns';
import { Wallet, Flame, Zap, IdCard, HeartHandshake } from 'lucide-react';
import { useBeneficiosStore } from '../../store/useBeneficiosStore';
import { CATEGORIAS_BENEFICIO } from '../../data/benefitsCalendar';
import { formatarData } from '../../utils/formatters';
import { imagemBeneficio, IMAGENS } from '../../data/siteImages';
import { PAGE_WRAP } from '../../utils/theme';
import { alertasBeneficios, lerFinalNis, salvarFinalNis, resolverBeneficios } from '../../utils/beneficiosHelpers';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import FilterTabs from '../../components/shared/FilterTabs';
import EmptyState from '../../components/ui/EmptyState';
import AppImage from '../../components/ui/AppImage';
import BeneficioAlertBanner from '../../components/shared/BeneficioAlertBanner';
import Input from '../../components/ui/Input';

const icones = { wallet: Wallet, flame: Flame, zap: Zap, 'id-card': IdCard, 'heart-handshake': HeartHandshake };

const BenefitsPage = () => {
  const { atualizadoEm, carregar, ativos } = useBeneficiosStore();
  const [filtro, setFiltro] = useState('todos');
  const [nis, setNis] = useState(() => lerFinalNis() || '');

  useEffect(() => { carregar(); }, [carregar]);

  const handleNis = (valor) => {
    const dig = valor.replace(/\D/g, '').slice(-1);
    setNis(dig);
    salvarFinalNis(dig);
  };

  const base = ativos();
  const lista = resolverBeneficios(
    base.filter((b) => filtro === 'todos' || b.categoria === filtro),
    nis
  );
  const alertas = alertasBeneficios(base, nis);

  return (
    <div className="pb-28">
      <BrandHeader titulo="Benefícios do Governo" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        <AppImage
          src={IMAGENS.paginas.beneficios}
          alt="Benefícios sociais"
          label="Benefícios"
          className="w-full mb-4"
          imgClassName="w-full h-36 object-cover rounded-2xl"
          placeholderClassName="w-full h-36"
        />
        <p className="text-[#6B7280] text-base mb-1">
          Datas dos próximos pagamentos e benefícios sociais.
        </p>
        {atualizadoEm && (
          <p className="text-sm text-[#6B7280] mb-4">
            Atualizado em {formatarData(atualizadoEm)}
          </p>
        )}

        <BeneficioAlertBanner alertas={alertas} />

        <button
          type="button"
          onClick={() => window.open('https://maps.google.com/?q=caixa+economica+fortaleza', '_blank')}
          className="w-full mb-4 flex items-center justify-center gap-2 bg-[#0D3B66] text-white font-semibold min-h-[48px] rounded-lg shadow-sm hover:bg-[#0a2f52] transition-colors"
        >
          Onde Sacar — Abrir mapa
        </button>

        <Card className="mb-4 bg-[#1B5E3B]/5 border-[#1B5E3B]/20">
          <Input
            label="Último dígito do seu NIS (Bolsa Família)"
            value={nis}
            onChange={(e) => handleNis(e.target.value)}
            placeholder="Ex: 7"
            maxLength={1}
          />
          <p className="text-sm text-gray-600 mt-2">
            Com o NIS, mostramos a data certa do Bolsa Família para você.
          </p>
        </Card>

        <FilterTabs opcoes={CATEGORIAS_BENEFICIO} ativo={filtro} onChange={setFiltro} />

        <div className="space-y-4 mt-5">
          {lista.length === 0 ? (
            <EmptyState icone="💰" titulo="Nenhum benefício cadastrado" descricao="A administradora atualizará em breve." />
          ) : (
            lista.map((b) => {
              const dias = differenceInDays(parseISO(b.proximaData), new Date());
              const emBreve = dias >= 0 && dias <= 3;
              const amanha = isTomorrow(parseISO(b.proximaData));
              const hoje = isToday(parseISO(b.proximaData));
              const Icone = icones[b.icone] || Wallet;
              const srcImagem = imagemBeneficio(b);

              return (
                <Card key={b.id} destaque={emBreve || amanha || hoje} className="overflow-hidden p-0">
                  {(amanha || hoje) && (
                    <div className="bg-[#0D3B66] texto-sobre-verde text-center py-2 text-sm font-bold">
                      {hoje ? 'HOJE é dia de pagamento!' : 'AMANHÃ é dia de pagamento!'}
                    </div>
                  )}
                  <AppImage
                    src={srcImagem}
                    alt={`Ilustração: ${b.nome}`}
                    label={`Imagem: ${b.nome}`}
                    className="w-full"
                    imgClassName="w-full h-36 object-cover"
                    placeholderClassName="w-full h-36 rounded-t-2xl rounded-b-none"
                    aspectRatio="21/9"
                  />
                  <div className="flex gap-4 p-5">
                    <div className="w-12 h-12 rounded-xl bg-[#1B5E3B]/10 flex items-center justify-center shrink-0">
                      <Icone className="w-6 h-6 text-[#1B5E3B]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap gap-2 items-start justify-between">
                        <h3 className="font-bold text-lg text-[#1A1A1A] texto-quebra">{b.nome}</h3>
                        {emBreve && !amanha && !hoje && (
                          <span className="text-sm font-bold bg-[#1B5E3B] texto-sobre-verde px-2 py-1 rounded-full shrink-0">
                            EM BREVE
                          </span>
                        )}
                      </div>
                      <p className="text-[#1B5E3B] font-semibold text-base mt-1">
                        Próximo: {formatarData(b.proximaData)}
                      </p>
                      <p className="text-[#4A4A4A] text-sm mt-1">{b.valorEstimado}</p>
                      {b.id === 'bolsa_familia' && nis && (
                        <p className="text-sm text-[#0D3B66] mt-1 font-medium">Seu NIS termina em {nis}</p>
                      )}
                      {b.finalNis && !nis && (
                        <p className="text-sm text-[#0D3B66] mt-1 font-medium">{b.finalNis}</p>
                      )}
                      <p className="text-[#4A4A4A] text-sm mt-2 leading-relaxed texto-quebra">{b.descricao}</p>
                    </div>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default BenefitsPage;
