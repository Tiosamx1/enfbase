/* Quiz: cálculo de dose (aba Cálculos). [pergunta, certa, errada1, errada2, errada3, explicação] */
const CALC_Q=[
['O frasco tem 15 mg em 5 mL. A prescrição é de 10 mg. Quantos mL aspirar?','3,33 mL','1,5 mL','7,5 mL','0,3 mL','15 mg — 5 mL; 10 mg — x. x = 10 × 5 ÷ 15 = 3,33 mL.'],
['A ampola tem 15 mg em 0,5 mL. A prescrição é de 6 mg. Quantos mL aspirar?','0,2 mL','2 mL','0,5 mL','1,25 mL','x = 6 × 0,5 ÷ 15 = 0,2 mL. Use seringa de 1 mL para medir.'],
['A ampola tem 40 mg em 2 mL. A prescrição é de 20 mg. Quantos mL aspirar?','1 mL','2 mL','0,5 mL','4 mL','x = 20 × 2 ÷ 40 = 1 mL (metade da ampola).'],
['A ampola tem 1 g em 2 mL. A prescrição é de 500 mg. Quantos mL aspirar?','1 mL','0,5 mL','2 mL','250 mL','Primeiro, mesma unidade: 1 g = 1.000 mg. x = 500 × 2 ÷ 1.000 = 1 mL.'],
['A ampola tem 10 mg em 1 mL. A prescrição é de 2,5 mg. Quantos mL aspirar?','0,25 mL','2,5 mL','0,4 mL','4 mL','x = 2,5 × 1 ÷ 10 = 0,25 mL.'],
['O frasco tem 25.000 UI em 5 mL. A prescrição é de 5.000 UI. Quantos mL aspirar?','1 mL','5 mL','0,2 mL','2,5 mL','x = 5.000 × 5 ÷ 25.000 = 1 mL.'],
['A ampola tem 1 mg em 1 mL. A prescrição é de 500 mcg. Quantos mL aspirar?','0,5 mL','5 mL','500 mL','0,05 mL','500 mcg = 0,5 mg. x = 0,5 × 1 ÷ 1 = 0,5 mL.'],
['A ampola tem 100 mg em 2 mL. A prescrição é de 50 mg. Quantos mL aspirar?','1 mL','2 mL','0,5 mL','4 mL','x = 50 × 2 ÷ 100 = 1 mL.'],
['Um frasco de 1 g foi reconstituído com 10 mL. A prescrição é de 750 mg. Quantos mL aspirar?','7,5 mL','0,75 mL','75 mL','1,33 mL','1 g = 1.000 mg. x = 750 × 10 ÷ 1.000 = 7,5 mL.'],
['A prescrição é de 1,5 g e cada frasco tem 500 mg. Quantos frascos são necessários?','3 frascos','1 frasco','2 frascos','5 frascos','1,5 g = 1.500 mg. 1.500 ÷ 500 = 3 frascos.'],
['Um frasco tem 15 mg em 5 mL. Qual é a concentração por mL?','3 mg/mL','75 mg/mL','0,33 mg/mL','15 mg/mL','Concentração = 15 ÷ 5 = 3 mg em cada mL.'],
['A prescrição está em mcg e o frasco em mg. O que fazer antes da regra de três?','Converter para a mesma unidade (1 mg = 1.000 mcg)','Fazer a conta direto, sem converter','Dividir tudo por 100','Usar só o volume do frasco','A regra de três só funciona com as duas quantidades na mesma unidade.']
];
