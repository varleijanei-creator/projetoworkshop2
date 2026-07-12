-- Seed: dados mock convertidos para registros reais
-- Imagens locais do mock mapeadas para URLs públicas equivalentes

INSERT INTO public.motorcycles (
  id, marca, modelo, ano, km, cor, categoria, selo, descricao,
  preco_valor, disponivel, status, cadastro, imagem_url,
  ficha_motor, ficha_velocidade_max, ficha_bateria, ficha_autonomia_km,
  ficha_recarga, ficha_torque, bateria_kwh, destaques
) VALUES
(
  'zero-srs', 'Zero', 'SR/S', 2024, 800, 'Preto Grafite', 'Esportiva', 'RARO',
  'Carenagem aerodinâmica em fibra de carbono, suspensão Showa ajustável e procedência impecável de primeiro dono.',
  189000, true, 'Publicado', '2026-06-28',
  'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80',
  'Síncrono de ímã permanente · 110 cv (82 kW) · 0–100 km/h em 3.4s',
  '200 km/h', '17.3 kWh', 259,
  '0–95% em 1h (carregador rápido opcional)', NULL, 17.3,
  ARRAY['Carenagem aerodinâmica em fibra de carbono', 'Suspensão Showa ajustável', 'Rodas forjadas de liga leve', 'Painel TFT conectado']
),
(
  'energica-ego', 'Energica', 'Ego+', 2023, 2100, 'Vermelho Corsa', 'Esportiva', 'ÚLTIMA UNIDADE',
  'Motor elétrico de 340 Nm de torque. Histórico completo e revisão oficial.',
  NULL, true, 'Publicado', '2026-06-20',
  'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80',
  'Síncrono de ímã permanente · 145 cv',
  '240 km/h', '22.5 kWh', 250,
  '0–80% em 40 min (DC rápido)', '340 Nm', 22.5,
  ARRAY['Torque de 340 Nm', 'Freios Brembo', 'Modos de pilotagem configuráveis', 'Chassi tubular de aço']
),
(
  'livewire-s2', 'LiveWire', 'S2 Del Mar', 2024, 500, 'Amarelo Misano', 'Naked', 'NOVO',
  'Chassi em alumínio, dinâmica esportiva e configuração específica para a unidade.',
  145000, true, 'Publicado', '2026-07-02',
  'https://images.unsplash.com/photo-1590243604327-11fa6c4b5233?auto=format&fit=crop&w=1200&q=80',
  'Motor elétrico · 84 cv',
  '180 km/h', '10.5 kWh', 176,
  '0–80% em 78 min', NULL, 10.5,
  ARRAY['Chassi monocoque em alumínio', 'Painel TFT circular', 'Modos de condução', 'Suspensão Showa']
),
(
  'niu-rqi', 'NIU', 'RQi GT', 2023, 3400, 'Cinza Titânio', 'Urbana', NULL,
  'Urbana premium com bateria removível dupla. Acabamento em couro e laudo independente.',
  62000, true, 'Publicado', '2026-05-30',
  'https://images.unsplash.com/photo-1449426468159-d96dbf395be7?auto=format&fit=crop&w=1200&q=80',
  'Motor no cubo · 30 cv',
  '100 km/h', '5.6 kWh (dupla)', 130,
  '0–100% em 3h30 (removível)', NULL, 5.6,
  ARRAY['Bateria removível dupla', 'Acabamento em couro', 'Conectividade via app', 'Freios CBS']
),
(
  'supersoco-tcmax', 'Super Soco', 'TC Max', 2024, 900, 'Verde Racing', 'Naked', 'RESERVADO',
  'Naked elétrica de 92 Nm. Painel digital e detalhes em alumínio escovado.',
  NULL, false, 'Publicado', '2026-06-12',
  'https://images.unsplash.com/photo-1547549082-6bc09f2049ae?auto=format&fit=crop&w=1200&q=80',
  'Motor Bosch · 5 kW',
  '95 km/h', '3.2 kWh', 110,
  '0–100% em 4h', '92 Nm', 3.2,
  ARRAY['Torque de 92 Nm', 'Painel digital', 'Detalhes em alumínio escovado', 'Freios a disco CBS']
),
(
  'voltz-evs', 'Voltz', 'EVS 350', 2023, 4800, 'Azul Elétrico', 'Urbana', NULL,
  'Elétrica nacional com bateria de lítio removível, presença para qualquer agenda urbana.',
  38500, true, 'Publicado', '2026-05-18',
  'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=80',
  'Motor no cubo · 4 kW',
  '90 km/h', '3.4 kWh', 90,
  '0–100% em 5h (removível)', NULL, 3.4,
  ARRAY['Bateria de lítio removível', 'Nacional com rede de assistência', 'Painel LCD', 'Modo eco']
),
(
  'bmw-ce04', 'BMW Motorrad', 'CE 04', 2024, 2800, 'Cinza Storm', 'Scooter', 'NOVO',
  'Scooter elétrica de design radical, integração digital total e conforto urbano premium.',
  98000, true, 'Publicado', '2026-07-05',
  'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=80',
  'Motor elétrico · 42 cv',
  '120 km/h', '8.9 kWh', 130,
  '0–80% em 65 min', NULL, 8.9,
  ARRAY['Tela TFT de 10,25"', 'Design monocoque radical', 'Modos de condução', 'Conectividade integrada']
),
(
  'surron-lightbee', 'Sur-Ron', 'Light Bee X', 2023, 1200, 'Preto Fosco', 'Off-road', NULL,
  'Off-road leve e ágil, com motor de resposta imediata e chassi de alumínio aeronáutico.',
  32000, true, 'Publicado', '2026-06-25',
  'https://images.unsplash.com/photo-1571068317774-912cee9f5c3e?auto=format&fit=crop&w=1200&q=80',
  'Motor central · 7.5 kW pico',
  '75 km/h', '2.6 kWh', 60,
  '0–100% em 3h', NULL, 2.6,
  ARRAY['Chassi de alumínio aeronáutico', 'Suspensão de longo curso', 'Peso reduzido (~50 kg)', 'Motor de resposta imediata']
),
(
  'kymco-f9', 'Kymco', 'F9', 2024, 1900, 'Branco Ártico', 'Adventure/Touring', NULL,
  'Touring elétrica de longa autonomia, postura confortável e tecnologia de recarga otimizada.',
  118000, true, 'Pausado', '2026-06-08',
  'https://images.unsplash.com/photo-1580310614729-ccd69652491d?auto=format&fit=crop&w=1200&q=80',
  'Motor elétrico · 40 cv',
  '150 km/h', '12.3 kWh', 200,
  '0–80% em 55 min', NULL, 12.3,
  ARRAY['Autonomia de 200 km', 'Postura de touring', 'Baús integrados', 'Recarga rápida']
)
ON CONFLICT (id) DO NOTHING;
