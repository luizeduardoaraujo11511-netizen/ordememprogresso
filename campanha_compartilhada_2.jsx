import { useState, useEffect, useCallback, useRef } from "react";

const CONTACTS = [
  {estado:"AC",capitulo:"Manoel Gonzaga Bezerra Filho",nome:"Glauber",tel:"5568999879174"},
  {estado:"AC",capitulo:"José Ferreira de Araújo",nome:"Guilherme",tel:"5568999952294"},
  {estado:"AC",capitulo:"Ir. Dilvo Ludovico Bareta",nome:"Felipe",tel:"5568992383119"},
  {estado:"AL",capitulo:"Ismar Nascimento da Silva",nome:"Pedro",tel:"5582991296214"},
  {estado:"AL",capitulo:"Delmiro Gouveia",nome:"Pedro",tel:"5582996067151"},
  {estado:"AL",capitulo:"Ascânio Rodrigues Correia",nome:"José Rodolfo",tel:"5582996600854"},
  {estado:"AL",capitulo:"Irmão Everaldo Damião",nome:"XXXXXX",tel:""},
  {estado:"AM",capitulo:"Cidade de Manaus",nome:"André",tel:"5592986274341"},
  {estado:"AM",capitulo:"Unidos na Esperança",nome:"Carlos",tel:"5592992135203"},
  {estado:"AM",capitulo:"Filhos do Verde Amazônico",nome:"Alysson",tel:"5592995195910"},
  {estado:"AM",capitulo:"Ajuricaba/Amazonas",nome:"Hugo",tel:"55929982858639"},
  {estado:"AM",capitulo:"Filhos das Águas",nome:"Douglas",tel:"5592991152902"},
  {estado:"AM",capitulo:"Sentinelas do Alto Rio Solimões",nome:"Diego",tel:"5597974007936"},
  {estado:"AM",capitulo:"Forte de Ega",nome:"Marcos",tel:"5597984056716"},
  {estado:"AM",capitulo:"Cavaleiros da Verdadeira Luz",nome:"Gabriel",tel:"5592993545060"},
  {estado:"AM",capitulo:"Cavaleiros da Velha Serpa",nome:"Hemanuel",tel:"5592985103201"},
  {estado:"AM",capitulo:"Comendador José Francisco Monteiro",nome:"XXXXX",tel:""},
  {estado:"AM",capitulo:"Cavaleiros da Justiça",nome:"Kassyano",tel:"5597984375683"},
  {estado:"AM",capitulo:"Cavaleiros do Solimões",nome:"Jean",tel:"5597991464307"},
  {estado:"AM",capitulo:"Protetores do Rio do Ouro",nome:"XXXXX",tel:""},
  {estado:"AM",capitulo:"Benedito de Araújo Manso",nome:"XXXXX",tel:""},
  {estado:"AP",capitulo:"Osmar Nery Marinho",nome:"Eduardo",tel:"5596991795537"},
  {estado:"AP",capitulo:"Harmonia e Fraternidade Santanense",nome:"XXXXXXX",tel:""},
  {estado:"AP",capitulo:"Francisco Lucas Matos de Oliveira",nome:"Pedro",tel:"5596999043895"},
  {estado:"BA",capitulo:"Sete de Setembro",nome:"Emanuel",tel:"5573981273563"},
  {estado:"BA",capitulo:"Itabuna",nome:"Gabriel",tel:"5573999379815"},
  {estado:"BA",capitulo:"Paulo Afonso",nome:"Pedro",tel:"5575991227734"},
  {estado:"BA",capitulo:"Teixeira de Freitas",nome:"Leonardo",tel:"5573988231135"},
  {estado:"BA",capitulo:"Ilheus",nome:"Arthur",tel:"5573991474696"},
  {estado:"BA",capitulo:"Itajuípe",nome:"Yan",tel:"5573999001321"},
  {estado:"BA",capitulo:"Juventude Barreirense",nome:"Rafael",tel:"5577981153889"},
  {estado:"BA",capitulo:"Conquistense",nome:"Brayner",tel:"5577991255471"},
  {estado:"BA",capitulo:"Sudoeste",nome:"José",tel:"5577991990243"},
  {estado:"BA",capitulo:"Liberdade",nome:"Gabriel",tel:"5571983416848"},
  {estado:"BA",capitulo:"Wilton Cunha II",nome:"Lorenzo",tel:"5573999579768"},
  {estado:"BA",capitulo:"Itapetinguense",nome:"Plínio",tel:"5577981527285"},
  {estado:"BA",capitulo:"Guanambiense",nome:"Augusto",tel:"5577998753339"},
  {estado:"BA",capitulo:"Luz e Fraternidade",nome:"César",tel:"5575991926622"},
  {estado:"BA",capitulo:"Itamaraju",nome:"XXXX",tel:"5573998543436"},
  {estado:"BA",capitulo:"Esperança de Camaçari",nome:"Carlos",tel:"5571981365021"},
  {estado:"BA",capitulo:"Clodoaldo Lira Rocha",nome:"José",tel:"5573999620293"},
  {estado:"BA",capitulo:"Juventude Hospitaleira de Barra",nome:"Gabriel",tel:"5574988479847"},
  {estado:"BA",capitulo:"Bom Jardim",nome:"Mateus",tel:"5577998101204"},
  {estado:"BA",capitulo:"Ibicaraí",nome:"Matheus",tel:"5573991729623"},
  {estado:"BA",capitulo:"Serrinha",nome:"Heitor",tel:"5575991088068"},
  {estado:"BA",capitulo:"Integração Harmoniosa",nome:"Arthur",tel:"5574999052715"},
  {estado:"BA",capitulo:"Juazeiro Bahia",nome:"Mateus",tel:"5574999792354"},
  {estado:"BA",capitulo:"Renovação Sertaneja Brumadense",nome:"Pedro",tel:"5577999008411"},
  {estado:"BA",capitulo:"Liberdade Harmoniosa",nome:"Gilberto",tel:"5574999505869"},
  {estado:"BA",capitulo:"Fernando Carlos Pinto de Queiróz",nome:"Gustavo",tel:"5575997047273"},
  {estado:"BA",capitulo:"Juventude Santamariense",nome:"Felipe",tel:"5577991305679"},
  {estado:"BA",capitulo:"Valença",nome:"Guilherme",tel:"5575987101279"},
  {estado:"BA",capitulo:"Vale do Mucuri",nome:"Edson",tel:"5573999396101"},
  {estado:"BA",capitulo:"Antonio Carvalho",nome:"Vitor",tel:"5577999991819"},
  {estado:"BA",capitulo:"Livramentense",nome:"João",tel:"5577999823884"},
  {estado:"BA",capitulo:"Caetiteense",nome:"Felype",tel:"5577992091653"},
  {estado:"BA",capitulo:"Correntinense Filhos de Gandhi",nome:"Luiz",tel:"5577999730138"},
  {estado:"BA",capitulo:"Cavaleiros Solidários de Porto Seguro",nome:"Guilherme",tel:"5573998251849"},
  {estado:"BA",capitulo:"União e Sabedoria",nome:"Zafir",tel:"5571981987486"},
  {estado:"BA",capitulo:"Coaraci",nome:"XXXX",tel:""},
  {estado:"BA",capitulo:"Templários do Oeste",nome:"Lucas",tel:"5577998758738"},
  {estado:"BA",capitulo:"Casa Nova",nome:"Igor",tel:"5574981395496"},
  {estado:"BA",capitulo:"Remanso",nome:"Guilherme",tel:"5574999059180"},
  {estado:"BA",capitulo:"Guardiões do Cruzeiro do Sul",nome:"Froes",tel:"5577999917373"},
  {estado:"BA",capitulo:"Filhos Unificadores do Bem da Chapada",nome:"Artur",tel:"5575992969643"},
  {estado:"BA",capitulo:"Renovação Diamantina de Seabra",nome:"Benício",tel:"5571999201105"},
  {estado:"BA",capitulo:"Cavaleiros da Mestra Nada",nome:"XXXX",tel:""},
  {estado:"BA",capitulo:"Templários da Acácia Aracience",nome:"XXXX",tel:""},
  {estado:"BA",capitulo:"Luz e Fraternidade Amargoense",nome:"Ìcaro",tel:"5575992745504"},
  {estado:"BA",capitulo:"Salvador",nome:"Josias",tel:"5575998762337"},
  {estado:"BA",capitulo:"Caculeense",nome:"Miguel",tel:"5577981386344"},
  {estado:"BA",capitulo:"Cavaleiros do Recôncavo",nome:"XXXX",tel:""},
  {estado:"BA",capitulo:"Poções - Francisco Paradella",nome:"Rafael",tel:"5577981683886"},
  {estado:"BA",capitulo:"Cavaleiros da Estrela Flamejante",nome:"Lucas",tel:"5577999135671"},
  {estado:"BA",capitulo:"José Fernandes da Silva Filho",nome:"Kauê",tel:"5575998300227"},
  {estado:"BA",capitulo:"Rio Branco",nome:"Vinicius",tel:"5577998201141"},
  {estado:"BA",capitulo:"Ipiaú - Edward Pereira de Oliveira",nome:"Gustavo",tel:"5573988432287"},
  {estado:"BA",capitulo:"Itaberaba",nome:"João",tel:"5575992539518"},
  {estado:"BA",capitulo:"Juventude União e Progresso",nome:"Guilherme",tel:"5577999903591"},
  {estado:"BA",capitulo:"Ariano Suassuna",nome:"Adson",tel:"5575992981746"},
  {estado:"BA",capitulo:"Mário Moreira",nome:"Eduardo",tel:"5571992695454"},
  {estado:"BA",capitulo:"Cavaleiros da Acácia",nome:"Augusto",tel:"5575999387845"},
  {estado:"BA",capitulo:"Ribeira do Pombal",nome:"João",tel:"5575999318276"},
  {estado:"BA",capitulo:"Tio Antonio Calado",nome:"Satoshi",tel:"5571981668595"},
  {estado:"BA",capitulo:"Cavaleiros das 7 Virtudes",nome:"Enzo",tel:"5577988360680"},
  {estado:"BA",capitulo:"28 de Julho",nome:"João",tel:"5573988673237"},
  {estado:"BA",capitulo:"Templários do Vale",nome:"Gabriel",tel:"5575992188765"},
  {estado:"BA",capitulo:"Itambeense Deus, Caridade e Amor",nome:"João",tel:"5577999031825"},
  {estado:"BA",capitulo:"Cavaleiros da Acácia do São Francisco",nome:"Julio",tel:"5577998698723"},
  {estado:"BA",capitulo:"Sementes do Orobó",nome:"Maurício",tel:"5575999283081"},
  {estado:"BA",capitulo:"Joias de Utinga",nome:"Augusto",tel:"5575999432533"},
  {estado:"BA",capitulo:"Elmo Meira",nome:"Pedro",tel:"5573998048253"},
  {estado:"CE",capitulo:"Cidade de Fortaleza",nome:"Maikon",tel:"5585986961169"},
  {estado:"CE",capitulo:"Tio Damião Dãozinho de Melo",nome:"José",tel:"5588996986704"},
  {estado:"CE",capitulo:"Juazeiro",nome:"Gabriel",tel:"5588981850656"},
  {estado:"CE",capitulo:"Cidade Iguatu",nome:"Tiago",tel:"5588998484150"},
  {estado:"CE",capitulo:"Cidade de Nova Russas",nome:"José",tel:"5588981696218"},
  {estado:"CE",capitulo:"Cidade de Mombaça",nome:"João",tel:"5588999878882"},
  {estado:"CE",capitulo:"Dragão do Mar",nome:"João",tel:"5585981555233"},
  {estado:"CE",capitulo:"Cidade do Crato",nome:"Francisco",tel:"5588999968663"},
  {estado:"CE",capitulo:"Patativa do Assaré",nome:"Antonio",tel:"5588996761382"},
  {estado:"CE",capitulo:"Cidade de Sobral",nome:"Nicolas",tel:"5588992124836"},
  {estado:"CE",capitulo:"Cidade de Senador Pompeu",nome:"Janiel",tel:"5588921667113"},
  {estado:"CE",capitulo:"Guardiões da Juventude Mauritiense",nome:"Renan",tel:"5588921655216"},
  {estado:"CE",capitulo:"Guardiões da Harmonia Varzealegreense",nome:"Luis",tel:"5588992783314"},
  {estado:"CE",capitulo:"Juventude Fraterna Canideense",nome:"João",tel:"5585996868806"},
  {estado:"CE",capitulo:"Cidade de Crateús",nome:"Pedro",tel:"5588981046587"},
  {estado:"CE",capitulo:"Príncipe do Vale",nome:"Francisco",tel:"5588996304587"},
  {estado:"CE",capitulo:"Príncipe do Monólitos",nome:"Enzo",tel:"5588997997491"},
  {estado:"CE",capitulo:"Tio Geraldo Luiz Gonzaga",nome:"Derik",tel:"5588999868698"},
  {estado:"CE",capitulo:"Guardiões da Fraternidade",nome:"Carlos",tel:"5588921595222"},
  {estado:"CE",capitulo:"Terra do Senhor Menino Deus",nome:"Kalil",tel:"5588996450751"},
  {estado:"CE",capitulo:"Tio Paulo Romeu Homem de Oliveira",nome:"Davi",tel:"5588997185427"},
  {estado:"CE",capitulo:"Luz da Ribeira dos Icós",nome:"Heytor",tel:"5588992035763"},
  {estado:"CE",capitulo:"Cidade de Cascavel",nome:"Brendson",tel:"5585991353698"},
  {estado:"CE",capitulo:"Cidade de Acopiara",nome:"Romulo",tel:"5588997482945"},
  {estado:"CE",capitulo:"Cavaleiros de Camocim",nome:"XXXXXXX",tel:"5588994608399"},
  {estado:"CE",capitulo:"Luz da Independência",nome:"Enzo",tel:"5588999944411"},
  {estado:"CE",capitulo:"Príncipes da Acácia",nome:"João",tel:"5588981495593"},
  {estado:"CE",capitulo:"Guardiões da Independência",nome:"XXXXXXX",tel:""},
  {estado:"CE",capitulo:"Templário Hugo de Payens",nome:"João",tel:"5585981241385"},
  {estado:"CE",capitulo:"Templários do Ipuçaba",nome:"Miguel",tel:"5588921446918"},
  {estado:"DF",capitulo:"Ave Branca",nome:"Leonardo",tel:"5561994477946"},
  {estado:"DF",capitulo:"Coração de Estudante",nome:"Ian",tel:"5561995815812"},
  {estado:"DF",capitulo:"Lealdade e Tolerância",nome:"Antenor",tel:"5561991927344"},
  {estado:"DF",capitulo:"Mutirão Social",nome:"Pedro",tel:"5561991295697"},
  {estado:"ES",capitulo:"Vitória",nome:"",tel:""},
  {estado:"ES",capitulo:"Vila Velha",nome:"",tel:""},
  {estado:"ES",capitulo:"Hugo de Payens da Serra",nome:"",tel:""},
  {estado:"ES",capitulo:"Barra de São Francisco",nome:"",tel:""},
  {estado:"ES",capitulo:"Alegre",nome:"",tel:""},
  {estado:"ES",capitulo:"São Mateus",nome:"",tel:""},
  {estado:"ES",capitulo:"Guaçuí",nome:"",tel:""},
  {estado:"ES",capitulo:"Damon e Pythias",nome:"",tel:""},
  {estado:"ES",capitulo:"Antonio Gonçalves Lança",nome:"",tel:""},
  {estado:"ES",capitulo:"Cavaleiros do Vale do Itabapoana",nome:"",tel:""},
  {estado:"GO",capitulo:"Guimarães Natal",nome:"João",tel:"5562985952635"},
  {estado:"GO",capitulo:"Anápolis",nome:"Alan",tel:"5562991765120"},
  {estado:"GO",capitulo:"Anhanguera",nome:"João",tel:"5562998600415"},
  {estado:"GO",capitulo:"Trindade",nome:"Renato",tel:"5562991611554"},
  {estado:"GO",capitulo:"Goiânia",nome:"Rafael",tel:"5562993435065"},
  {estado:"GO",capitulo:"Itumbiara",nome:"Edu",tel:"5564996770002"},
  {estado:"GO",capitulo:"Arte Real II",nome:"Cauã",tel:"5562951809070"},
  {estado:"GO",capitulo:"Roque Diniz Arruda",nome:"Kauã",tel:"5564993260334"},
  {estado:"GO",capitulo:"Cavaleiros do III Milênio",nome:"Luís",tel:"5564993341271"},
  {estado:"GO",capitulo:"Rio Verde",nome:"Henrico",tel:"5564981697279"},
  {estado:"GO",capitulo:"Fraternidade, Luz, Amor e Vida",nome:"Igor",tel:"5562991775566"},
  {estado:"GO",capitulo:"Cavaleiros do Vale de Itumbiara",nome:"Eduardo",tel:"5564993023025"},
  {estado:"GO",capitulo:"Obreiros da Arca Real",nome:"Santiago",tel:"5562991020467"},
  {estado:"GO",capitulo:"Cavaleiros da Estrela Buritialegrense",nome:"Ryan",tel:"5564992771616"},
  {estado:"GO",capitulo:"Sete Luzes do Sudoeste",nome:"Emmanuel",tel:"556499797031"},
  {estado:"GO",capitulo:"Cavaleiros Templarios da Luz e Liberdade de Morrinhos",nome:"Alexandre",tel:"5564992863322"},
  {estado:"GO",capitulo:"Cavaleiros de Atenas de Catalão",nome:"João",tel:"5564999761133"},
  {estado:"GO",capitulo:"Nilton Aparecido Blaz",nome:"Brenno",tel:"5562984236809"},
  {estado:"GO",capitulo:"Cavaleiro das Sete Virtudes",nome:"Diogo",tel:"5561991828690"},
  {estado:"GO",capitulo:"Aprendizes do Bem",nome:"Victor",tel:"5564992395830"},
  {estado:"GO",capitulo:"Harmonia e Fraternidade",nome:"Guilherme",tel:"5562999290658"},
  {estado:"GO",capitulo:"Fraternidade Pedras Brilhantes",nome:"Iago",tel:"5562999256428"},
  {estado:"GO",capitulo:"Manuel Guilhermino",nome:"Pablo",tel:"5562981098789"},
  {estado:"MA",capitulo:"Vagner Benedito Ramalho Filho",nome:"Bruno",tel:"5599981412200"},
  {estado:"MA",capitulo:"Juventude Fraterna",nome:"José",tel:"5598981652341"},
  {estado:"MA",capitulo:"Waldemar Gomes Pereira",nome:"Arthur",tel:"5599982851003"},
  {estado:"MA",capitulo:"Chapadinha",nome:"Euclides",tel:"5598987163604"},
  {estado:"MA",capitulo:"Joacy Farias Mendes",nome:"Igor",tel:"5598985993739"},
  {estado:"MA",capitulo:"Sidney Aguiar Milhomem",nome:"João",tel:"5599991412787"},
  {estado:"MA",capitulo:"Educação e Moral",nome:"Lucas",tel:"559884353537"},
  {estado:"MA",capitulo:"Cavaleiros do Vale do Mearim",nome:"Cristian",tel:"5599981214693"},
  {estado:"MA",capitulo:"Tio Raimundo Noleto de Sousa",nome:"Israel",tel:"559984572225"},
  {estado:"MA",capitulo:"Cavaleiros do Diamante Azul",nome:"Caio",tel:"5599981254157"},
  {estado:"MA",capitulo:"Francisco Alves de Sousa",nome:"Admar",tel:"5598981326798"},
  {estado:"MA",capitulo:"Cavaleiros da Esperança Tio José Marcos",nome:"XXXX",tel:""},
  {estado:"MA",capitulo:"Dr. Miguel Moreira da Silva",nome:"Rafael",tel:"5599981351074"},
  {estado:"MA",capitulo:"Tio Salomão Sá e Lima",nome:"XXXX",tel:""},
  {estado:"MA",capitulo:"Gonçalves Dias",nome:"Antonio",tel:"559891484303"},
  {estado:"MG",capitulo:"Belo Horizonte",nome:"",tel:""},
  {estado:"MG",capitulo:"Juiz de Fora",nome:"",tel:""},
  {estado:"MG",capitulo:"Paracatu",nome:"",tel:""},
  {estado:"MG",capitulo:"Frutal",nome:"",tel:""},
  {estado:"MG",capitulo:"Montes Claros",nome:"",tel:""},
  {estado:"MG",capitulo:"Pirapora",nome:"",tel:""},
  {estado:"MG",capitulo:"Cabo Verde",nome:"",tel:""},
  {estado:"MG",capitulo:"Governador Valadares",nome:"",tel:""},
  {estado:"MG",capitulo:"Januária",nome:"",tel:""},
  {estado:"MG",capitulo:"Brejo das Almas",nome:"",tel:""},
  {estado:"MG",capitulo:"Pavão",nome:"",tel:""},
  {estado:"MG",capitulo:"Guido Marlière",nome:"",tel:""},
  {estado:"MG",capitulo:"Janaúba",nome:"",tel:""},
  {estado:"MG",capitulo:"Arte Real",nome:"",tel:""},
  {estado:"MG",capitulo:"União de Uberaba",nome:"",tel:""},
  {estado:"MG",capitulo:"Taiobeiras",nome:"",tel:""},
  {estado:"MG",capitulo:"Esperança da Acácia Viçosense",nome:"",tel:""},
  {estado:"MG",capitulo:"Princesa do Sul",nome:"",tel:""},
  {estado:"MG",capitulo:"Poços de Caldas",nome:"",tel:""},
  {estado:"MG",capitulo:"Uberlândia",nome:"",tel:""},
  {estado:"MG",capitulo:"Carmo do Paranaíba",nome:"",tel:""},
  {estado:"MG",capitulo:"Patos de Minas",nome:"",tel:""},
  {estado:"MG",capitulo:"Iturama",nome:"",tel:""},
  {estado:"MG",capitulo:"Ipatinga",nome:"",tel:""},
  {estado:"MG",capitulo:"Araxá",nome:"",tel:""},
  {estado:"MG",capitulo:"Araguari",nome:"",tel:""},
  {estado:"MG",capitulo:"São João del Rei",nome:"",tel:""},
  {estado:"MG",capitulo:"Rio Pardo de Minas",nome:"",tel:""},
  {estado:"MG",capitulo:"União de Ituiutaba",nome:"",tel:""},
  {estado:"MG",capitulo:"Crenivaldo Carlos de Oliveira",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros Livres de Alfenas",nome:"",tel:""},
  {estado:"MG",capitulo:"Salinas",nome:"",tel:""},
  {estado:"MG",capitulo:"Santo Graal",nome:"",tel:""},
  {estado:"MG",capitulo:"Fraternidade Riobranquense",nome:"",tel:""},
  {estado:"MG",capitulo:"Bocaiúva",nome:"",tel:""},
  {estado:"MG",capitulo:"Francisco José de Queiroz",nome:"",tel:""},
  {estado:"MG",capitulo:"Cidade dos Profetas",nome:"",tel:""},
  {estado:"MG",capitulo:"União de Contagem",nome:"",tel:""},
  {estado:"MG",capitulo:"Humberto Martins",nome:"",tel:""},
  {estado:"MG",capitulo:"Oliveiros Elias Zeitune",nome:"",tel:""},
  {estado:"MG",capitulo:"Jaime Salgado",nome:"",tel:""},
  {estado:"MG",capitulo:"Inconfidentes",nome:"",tel:""},
  {estado:"MG",capitulo:"Sete Lagoas",nome:"",tel:""},
  {estado:"MG",capitulo:"Filadelfia",nome:"",tel:""},
  {estado:"MG",capitulo:"Ouro Branco",nome:"",tel:""},
  {estado:"MG",capitulo:"José Garibaldi",nome:"",tel:""},
  {estado:"MG",capitulo:"Luz das Vertentes",nome:"",tel:""},
  {estado:"MG",capitulo:"Luz do Oriente II",nome:"",tel:""},
  {estado:"MG",capitulo:"Luzes da Conquista",nome:"",tel:""},
  {estado:"MG",capitulo:"Ubá",nome:"",tel:""},
  {estado:"MG",capitulo:"Muriaé",nome:"",tel:""},
  {estado:"MG",capitulo:"Fraternidade Queluziana",nome:"",tel:""},
  {estado:"MG",capitulo:"Odilon Teodoro Leite",nome:"",tel:""},
  {estado:"MG",capitulo:"União de Ibiá",nome:"",tel:""},
  {estado:"MG",capitulo:"Pompeu",nome:"",tel:""},
  {estado:"MG",capitulo:"Esperança e Liberdade",nome:"",tel:""},
  {estado:"MG",capitulo:"Apóstolos da Fraternidade",nome:"",tel:""},
  {estado:"MG",capitulo:"Areias Brancas de Formiga",nome:"",tel:""},
  {estado:"MG",capitulo:"União de Divinópolis",nome:"",tel:""},
  {estado:"MG",capitulo:"Fraternidade Piumhiense",nome:"",tel:""},
  {estado:"MG",capitulo:"Deus e Caridade",nome:"",tel:""},
  {estado:"MG",capitulo:"Pouso Alegre",nome:"",tel:""},
  {estado:"MG",capitulo:"Cambuí",nome:"",tel:""},
  {estado:"MG",capitulo:"Tríplice Aliança de Patrocinio",nome:"",tel:""},
  {estado:"MG",capitulo:"Conceição Aparecida",nome:"",tel:""},
  {estado:"MG",capitulo:"Jovens Unidos Demolays de Passos",nome:"",tel:""},
  {estado:"MG",capitulo:"Jovens Templários de Sabará",nome:"",tel:""},
  {estado:"MG",capitulo:"Atalaia do Norte",nome:"",tel:""},
  {estado:"MG",capitulo:"Moises Soares de Oliveira",nome:"",tel:""},
  {estado:"MG",capitulo:"Waldemar Barbosa",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavalheiros da Justiça",nome:"",tel:""},
  {estado:"MG",capitulo:"Manhuaçu",nome:"",tel:""},
  {estado:"MG",capitulo:"Guerreiros das Virtudes",nome:"",tel:""},
  {estado:"MG",capitulo:"Harmonia e Paz",nome:"",tel:""},
  {estado:"MG",capitulo:"Belos Campos",nome:"",tel:""},
  {estado:"MG",capitulo:"José Drummond",nome:"",tel:""},
  {estado:"MG",capitulo:"Porteirinha",nome:"",tel:""},
  {estado:"MG",capitulo:"Conceição das Alagoas",nome:"",tel:""},
  {estado:"MG",capitulo:"Jaíba",nome:"",tel:""},
  {estado:"MG",capitulo:"Anjos Guerreiros de Carmo do Rio Claro",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros da Luz de São Gotardo",nome:"",tel:""},
  {estado:"MG",capitulo:"Filhos da Luz e Virtude Itamogiense",nome:"",tel:""},
  {estado:"MG",capitulo:"Ipanema",nome:"",tel:""},
  {estado:"MG",capitulo:"Reinaldo Rodrigues dos Santos",nome:"",tel:""},
  {estado:"MG",capitulo:"Acácia Montebelense",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros de Cristo",nome:"",tel:""},
  {estado:"MG",capitulo:"Cataguases",nome:"",tel:""},
  {estado:"MG",capitulo:"Jesus O Meigo Nazareno",nome:"",tel:""},
  {estado:"MG",capitulo:"Abaeté",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros do Pontal de Elói Mendes",nome:"",tel:""},
  {estado:"MG",capitulo:"Espera Feliz",nome:"",tel:""},
  {estado:"MG",capitulo:"Mato Verde",nome:"",tel:""},
  {estado:"MG",capitulo:"Acácia de Bambuí",nome:"",tel:""},
  {estado:"MG",capitulo:"Márcio da Costa Abrão",nome:"",tel:""},
  {estado:"MG",capitulo:"Amor, Verdade e Justiça",nome:"",tel:""},
  {estado:"MG",capitulo:"Bom Despacho",nome:"",tel:""},
  {estado:"MG",capitulo:"Heraldo Pimenta de Figueiredo",nome:"",tel:""},
  {estado:"MG",capitulo:"Confidentes de Vila Rica",nome:"",tel:""},
  {estado:"MG",capitulo:"Guerreiros da Acácia",nome:"",tel:""},
  {estado:"MG",capitulo:"Templários de Itabira",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros da Paz de Rio Paranaíba",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros do Graal",nome:"",tel:""},
  {estado:"MG",capitulo:"Raul Soares",nome:"",tel:""},
  {estado:"MG",capitulo:"Grandes Conselheiros",nome:"",tel:""},
  {estado:"MG",capitulo:"Estrela Montealegrense",nome:"",tel:""},
  {estado:"MG",capitulo:"Emunah",nome:"",tel:""},
  {estado:"MG",capitulo:"Ação e Trabalho de Tupaciguara",nome:"",tel:""},
  {estado:"MG",capitulo:"Guardiões do Templo de Alpinópolis",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros do Velho Chico",nome:"",tel:""},
  {estado:"MG",capitulo:"Deus, Justiça e União",nome:"",tel:""},
  {estado:"MG",capitulo:"Pioneiros do Nordeste",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros da Acácia De Buritis",nome:"",tel:""},
  {estado:"MG",capitulo:"Irmão Élder Bonifácio Goés",nome:"",tel:""},
  {estado:"MG",capitulo:"Juiz de Fora II",nome:"",tel:""},
  {estado:"MG",capitulo:"Lealdade e Justiça II",nome:"",tel:""},
  {estado:"MG",capitulo:"Aston José de Campos",nome:"",tel:""},
  {estado:"MG",capitulo:"Inconfidentes Mineiros",nome:"",tel:""},
  {estado:"MG",capitulo:"Bandeirantes do Vale",nome:"",tel:""},
  {estado:"MG",capitulo:"Fênix do Oriente",nome:"",tel:""},
  {estado:"MG",capitulo:"Culto Ao Dever",nome:"",tel:""},
  {estado:"MG",capitulo:"Vigilantes de Arcos",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros Guardiões da Virtude",nome:"",tel:""},
  {estado:"MG",capitulo:"Dom Enzo Rinaldini",nome:"",tel:""},
  {estado:"MG",capitulo:"Monte Azul",nome:"",tel:""},
  {estado:"MG",capitulo:"Torre de Vigia",nome:"",tel:""},
  {estado:"MG",capitulo:"Templários da Canastra",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros da Mantiqueira",nome:"",tel:""},
  {estado:"MG",capitulo:"Esperança e Virtude Rio Vermelho",nome:"",tel:""},
  {estado:"MG",capitulo:"João Pessanha",nome:"",tel:""},
  {estado:"MG",capitulo:"Capela Nova de Betim",nome:"",tel:""},
  {estado:"MG",capitulo:"Fronteira",nome:"",tel:""},
  {estado:"MG",capitulo:"Estrela do Monte",nome:"",tel:""},
  {estado:"MG",capitulo:"Cavaleiros da Alvorada",nome:"",tel:""},
  {estado:"MG",capitulo:"Hugulino José da Costa",nome:"",tel:""},
  {estado:"MG",capitulo:"Sentinelas de Bom Sucesso",nome:"",tel:""},
  {estado:"MG",capitulo:"Célio Campos Rabelo",nome:"",tel:""},
  {estado:"MG",capitulo:"Virtudes da Acácia",nome:"",tel:""},
  {estado:"MS",capitulo:"Campo Grande",nome:"",tel:""},
  {estado:"MS",capitulo:"Guardiões da Natureza",nome:"",tel:""},
  {estado:"MS",capitulo:"João Affonso de Barros Mello",nome:"",tel:""},
  {estado:"MS",capitulo:"Waldomiro Venâncio",nome:"",tel:""},
  {estado:"MS",capitulo:"Dourados",nome:"",tel:""},
  {estado:"MS",capitulo:"Ponta Porã",nome:"",tel:""},
  {estado:"MS",capitulo:"Antônio Alarico Faro",nome:"",tel:""},
  {estado:"MS",capitulo:"Dois de Abril",nome:"",tel:""},
  {estado:"MS",capitulo:"Otávio Vieira de Lima",nome:"",tel:""},
  {estado:"MS",capitulo:"Roberto Ribeiro de Souza",nome:"",tel:""},
  {estado:"MS",capitulo:"Álvaro Palmeira",nome:"",tel:""},
  {estado:"MS",capitulo:"Nova Andradina",nome:"",tel:""},
  {estado:"MS",capitulo:"Guardiões das Sete Virtudes de Bataguassu",nome:"",tel:""},
  {estado:"MS",capitulo:"Maracaju",nome:"",tel:""},
  {estado:"MS",capitulo:"18 de Março - Chow Chow",nome:"",tel:""},
  {estado:"MS",capitulo:"Chapadão do Sul",nome:"",tel:""},
  {estado:"MS",capitulo:"Nova Era",nome:"",tel:""},
  {estado:"MS",capitulo:"Bela Vista",nome:"",tel:""},
  {estado:"MS",capitulo:"Grão-Mestre Muxeque Chinzarian",nome:"",tel:""},
  {estado:"MS",capitulo:"Pharol do Norte",nome:"",tel:""},
  {estado:"MS",capitulo:"Waldir Gomes Vilarinho",nome:"",tel:""},
  {estado:"MT",capitulo:"Rondonópolis",nome:"Gabriel",tel:"556696436132"},
  {estado:"MT",capitulo:"Cuiabá",nome:"Caio",tel:"556592360425"},
  {estado:"MT",capitulo:"Marechal Rondon",nome:"Erick",tel:"556592667597"},
  {estado:"MT",capitulo:"Cavaleiros de Um Novo Tempo",nome:"Murilo",tel:"556599738765"},
  {estado:"MT",capitulo:"Jaciara",nome:"Davi",tel:"556696657569"},
  {estado:"MT",capitulo:"Alexandre Carlos Pierre",nome:"José",tel:"556596705179"},
  {estado:"MT",capitulo:"Ronan Borges Alves",nome:"João",tel:"556599484897"},
  {estado:"MT",capitulo:"Tangará",nome:"Caio",tel:"556592023590"},
  {estado:"MT",capitulo:"Sorriso",nome:"Arthur",tel:"556692480289"},
  {estado:"MT",capitulo:"Cavaleiros da Era de Aquarius",nome:"Pedro",tel:"5566992025937"},
  {estado:"MT",capitulo:"Sol Nascente",nome:"Rafael",tel:"556581168145"},
  {estado:"MT",capitulo:"Várzea Grande",nome:"Otavio",tel:"556592852048"},
  {estado:"MT",capitulo:"Alta Floresta",nome:"Emerson",tel:"556684226339"},
  {estado:"MT",capitulo:"Sinop",nome:"Guilherme",tel:"556696004813"},
  {estado:"MT",capitulo:"XVIII de Março",nome:"José",tel:"556596678375"},
  {estado:"MT",capitulo:"Juventude da Acácia Cuiabana",nome:"Henrique",tel:"556592406579"},
  {estado:"MT",capitulo:"Everaldo Vicente Pereira",nome:"Carlos",tel:"556699204095"},
  {estado:"MT",capitulo:"Guardiões da Serra do Roncador",nome:"Mateus",tel:"5566984209439"},
  {estado:"MT",capitulo:"Conquista e Integração",nome:"Igor",tel:"556599743892"},
  {estado:"MT",capitulo:"Cavaleiros da Paz",nome:"João",tel:"556599624485"},
  {estado:"MT",capitulo:"Cavaleiros do Guaporé",nome:"Kaique",tel:"556581017307"},
  {estado:"MT",capitulo:"União Fraternal Parecis",nome:"Victor",tel:"5565993625046"},
  {estado:"MT",capitulo:"8 de Abril",nome:"Gabriel",tel:"556599541311"},
  {estado:"MT",capitulo:"Estrela de Davi",nome:"Enrique",tel:"5565993501415"},
  {estado:"MT",capitulo:"União das Luzes",nome:"Erick",tel:"556596313307"},
  {estado:"MT",capitulo:"Acácia do Arinos",nome:"Carlos",tel:"556596360604"},
  {estado:"MT",capitulo:"Sentinela Cuiabana",nome:"Murilo",tel:"556596260311"},
  {estado:"MT",capitulo:"Constelação dos Magos",nome:"Felipe",tel:"5566996326443"},
  {estado:"MT",capitulo:"Antonio dos Reis Rodrigues",nome:"Nicolas",tel:"556696649112"},
  {estado:"MT",capitulo:"Cavaleiros da Paz",nome:"",tel:""},
  {estado:"PA",capitulo:"Castanhal",nome:"Thomas",tel:"5591991912902"},
  {estado:"PA",capitulo:"Harmonia e Fraternidade",nome:"Saulo",tel:"5591985184930"},
  {estado:"PA",capitulo:"Jamil José Dahas",nome:"Théo Cesar",tel:"5591983393080"},
  {estado:"PA",capitulo:"Capanema",nome:"Joaquim",tel:"5591980151679"},
  {estado:"PA",capitulo:"Eunápio Ataíde Pinheiro",nome:"Marco Antonio",tel:"5594992597890"},
  {estado:"PA",capitulo:"Pedro Marinho de Oliveira",nome:"Lucas",tel:"5594991717172"},
  {estado:"PA",capitulo:"Manoel Lourenço Alves",nome:"XXXXXXX",tel:"5594992312528"},
  {estado:"PA",capitulo:"Fênix",nome:"Arthur",tel:"5593992132101"},
  {estado:"PA",capitulo:"Estrela da Amazônia",nome:"Murilo",tel:"5591993847832"},
  {estado:"PA",capitulo:"Samuel Cardoso Câmara",nome:"Rafael",tel:"5566999748383"},
  {estado:"PA",capitulo:"Isaías de Freitas Mouser",nome:"João Vitor",tel:"5593992338783"},
  {estado:"PA",capitulo:"Guardiões do Tapajós",nome:"Arthur",tel:"5594999093876"},
  {estado:"PA",capitulo:"Lealdade e Justiça",nome:"Romeu",tel:"5593992057732"},
  {estado:"PA",capitulo:"Alcides Alves Nascimento",nome:"Erick",tel:"5591984221162"},
  {estado:"PA",capitulo:"Padre Eutíquio",nome:"Derick",tel:"5594991376382"},
  {estado:"PA",capitulo:"Antonio José Barreto",nome:"XXXXXXXX",tel:"5594992530138"},
  {estado:"PA",capitulo:"Silvino Palma",nome:"Hitauan",tel:"5594981397226"},
  {estado:"PA",capitulo:"Estrela de Canaã",nome:"Marco",tel:"5591984928366"},
  {estado:"PA",capitulo:"União e Fraternidade Xinguarense",nome:"Joaquin",tel:"5591998310068"},
  {estado:"PA",capitulo:"Lauro Sodré do Grão-pará",nome:"Cauã Duarte",tel:"5594992046698"},
  {estado:"PA",capitulo:"Dom Pedro II",nome:"Wendrell",tel:"5591985792128"},
  {estado:"PA",capitulo:"Cavaleiros Templários Estrela de Tucumã",nome:"João Mateus",tel:"5599981991614"},
  {estado:"PA",capitulo:"Aurora Real",nome:"Carlos Kauan",tel:"5593984109598"},
  {estado:"PA",capitulo:"Aleksandro Santos Lima",nome:"Otavio",tel:"5591993692287"},
  {estado:"PA",capitulo:"Leonardo Cirino",nome:"Wesley",tel:""},
  {estado:"PA",capitulo:"Raimundo Pontes Medeiros",nome:"Daniel",tel:""},
  {estado:"PB",capitulo:"Deus, Pátria e Família",nome:"Miguel",tel:"5583988406542"},
  {estado:"PB",capitulo:"João Pessoa",nome:"Pedro",tel:"5583999819407"},
  {estado:"PB",capitulo:"Príncipes da Paz",nome:"Maycom",tel:"558393931887"},
  {estado:"PB",capitulo:"Redenção São-bentense",nome:"Guilherme",tel:"558386410020"},
  {estado:"PB",capitulo:"Cavaleiros de Templários de Pombal",nome:"Pedro",tel:"558396940926"},
  {estado:"PB",capitulo:"Tio Severino Ferreira da Nóbrega",nome:"Ryan",tel:"558399067615"},
  {estado:"PB",capitulo:"Defensores do Vale e da Liberdade",nome:"César",tel:"558399266205"},
  {estado:"PB",capitulo:"João Bosco Marques de Sousa",nome:"Miguel",tel:"558394055803"},
  {estado:"PB",capitulo:"Templários Piemont",nome:"João",tel:"558391262088"},
  {estado:"PB",capitulo:"Cavaleiros da Morada do Sol",nome:"João",tel:"5583981838311"},
  {estado:"PB",capitulo:"Águia de Haya",nome:"Samuel",tel:"558396476019"},
  {estado:"PB",capitulo:"Ivon Leite de Azevedo",nome:"Lucas",tel:"558394201929"},
  {estado:"PB",capitulo:"Ariosvaldo Alves de Almeida",nome:"Luís",tel:"558396651997"},
  {estado:"PB",capitulo:"Belem do Arrojado",nome:"Renato",tel:"558396171785"},
  {estado:"PB",capitulo:"Venerável Luiz Gonzaga da Costa",nome:"João",tel:"558398297308"},
  {estado:"PB",capitulo:"Guardiões da Virtudes Paulistense",nome:"John",tel:"558398759611"},
  {estado:"PB",capitulo:"Iraildo Liberal Bezerra",nome:"Brayan",tel:"558396175781"},
  {estado:"PB",capitulo:"Defensores do Rio Vermelho",nome:"Manuel",tel:"5583996599981"},
  {estado:"PB",capitulo:"Manoel Martinez Fernandez",nome:"Pedro",tel:"558399472267"},
  {estado:"PB",capitulo:"Paladinos do Araçá",nome:"XXXXX",tel:""},
  {estado:"PB",capitulo:"Guardiões do Real Segredo",nome:"João",tel:"5583994059445"},
  {estado:"PB",capitulo:"Grão-Mestre Carlos Augusto Braz Cavalcante",nome:"XXXXX",tel:""},
  {estado:"PB",capitulo:"Templários de São Thome",nome:"Andrey",tel:"558396311875"},
  {estado:"PE",capitulo:"Caruaru",nome:"",tel:""},
  {estado:"PE",capitulo:"Petrolina",nome:"",tel:""},
  {estado:"PE",capitulo:"Irmão Joaquim Alves Figueiredo Neto",nome:"",tel:""},
  {estado:"PE",capitulo:"Salgueiro",nome:"",tel:""},
  {estado:"PE",capitulo:"Pernambuco",nome:"",tel:""},
  {estado:"PE",capitulo:"Itaíba",nome:"",tel:""},
  {estado:"PE",capitulo:"Garanhuns",nome:"",tel:""},
  {estado:"PE",capitulo:"Marcos Meneses",nome:"",tel:""},
  {estado:"PE",capitulo:"José Edinaldo Cavalcanti",nome:"",tel:""},
  {estado:"PE",capitulo:"Ouro Branco II",nome:"",tel:""},
  {estado:"PE",capitulo:"São Francisco",nome:"",tel:""},
  {estado:"PE",capitulo:"Guerreiros",nome:"",tel:""},
  {estado:"PE",capitulo:"Guardiões Templários de Arcoverde",nome:"",tel:""},
  {estado:"PE",capitulo:"Cavaleiros Templários de Pesqueira",nome:"",tel:""},
  {estado:"PE",capitulo:"Recife",nome:"",tel:""},
  {estado:"PE",capitulo:"Serra-talhadense",nome:"",tel:""},
  {estado:"PE",capitulo:"Irmão Zequinha",nome:"",tel:""},
  {estado:"PE",capitulo:"Fraternidade Palmarense",nome:"",tel:""},
  {estado:"PE",capitulo:"Obreiros do Norte",nome:"",tel:""},
  {estado:"PE",capitulo:"Cavaleiros da Penha",nome:"",tel:""},
  {estado:"PE",capitulo:"Tio Paulo Ney Mudo",nome:"",tel:""},
  {estado:"PE",capitulo:"Leão do Norte II",nome:"",tel:""},
  {estado:"PI",capitulo:"Guardiões do Piauí",nome:"",tel:""},
  {estado:"PI",capitulo:"Luiz Ribeiro Gonçalves Neto",nome:"",tel:""},
  {estado:"PI",capitulo:"Francisco Rosa Filho",nome:"",tel:""},
  {estado:"PI",capitulo:"João Noleto de Sousa",nome:"",tel:""},
  {estado:"PI",capitulo:"Antonio Cardoso de Albuquerque",nome:"",tel:""},
  {estado:"PI",capitulo:"Esperança Jovem Simoense",nome:"",tel:""},
  {estado:"PI",capitulo:"Mestre Rubens Mendes Amorim",nome:"",tel:""},
  {estado:"PI",capitulo:"Professor Carvalho Neves",nome:"",tel:""},
  {estado:"PI",capitulo:"José Barreto de Albuquerque",nome:"",tel:""},
  {estado:"PI",capitulo:"Manoel Ferreira de Sousa",nome:"",tel:""},
  {estado:"PI",capitulo:"Pedro Alves de Sousa",nome:"",tel:""},
  {estado:"PI",capitulo:"Pedro de Moraes Freitas",nome:"",tel:""},
  {estado:"PI",capitulo:"Cavaleiros do Vale do Sambito",nome:"",tel:""},
  {estado:"PI",capitulo:"Cavaleiros do Velho Monge",nome:"",tel:""},
  {estado:"PI",capitulo:"Cavaleiros do Sol Nascente",nome:"",tel:""},
  {estado:"PI",capitulo:"Valdir Edson Soares",nome:"",tel:""},
  {estado:"PI",capitulo:"Serra da Capivara",nome:"",tel:""},
  {estado:"PI",capitulo:"João Saraiva Leão",nome:"",tel:""},
  {estado:"PI",capitulo:"José Francisco de Sales",nome:"",tel:""},
  {estado:"PI",capitulo:"Raimundo Nonato de Brito",nome:"",tel:""},
  {estado:"PI",capitulo:"José de Moura Leal",nome:"",tel:""},
  {estado:"PI",capitulo:"Adalberto Barbosa de Deus",nome:"",tel:""},
  {estado:"PI",capitulo:"Guilherme Paulo",nome:"",tel:""},
  {estado:"PI",capitulo:"Abel Demostenes de Sousa",nome:"",tel:""},
  {estado:"PI",capitulo:"Mestre Felipe Ribeiro Duailibe",nome:"",tel:""},
  {estado:"PR",capitulo:"Francisco Beltrão",nome:"Heitor",tel:"5546991040153"},
  {estado:"PR",capitulo:"Getúlio Pereira Salerno",nome:"Felipe",tel:"5543996146678"},
  {estado:"PR",capitulo:"União Paranaense",nome:"Lucas",tel:"5541984400158"},
  {estado:"PR",capitulo:"Larmenius",nome:"",tel:"5544991575094"},
  {estado:"PR",capitulo:"Eugênio Mancuello",nome:"",tel:"5542984351675"},
  {estado:"PR",capitulo:"Pato Branco",nome:"Roberto",tel:"5546999428420"},
  {estado:"PR",capitulo:"Cascavel",nome:"Ícaro",tel:"5545999331885"},
  {estado:"PR",capitulo:"Nilton Ricardo Lang",nome:"",tel:"5545999859246"},
  {estado:"PR",capitulo:"Medianeira",nome:"Murilo",tel:"5545991391946"},
  {estado:"PR",capitulo:"Ponta Grossa",nome:"Lucas",tel:"5542999887209"},
  {estado:"PR",capitulo:"Caminhos da Virtude",nome:"Guilherme",tel:"5541997440236"},
  {estado:"PR",capitulo:"Campos de Palmas",nome:"Vinícius",tel:"5546999009175"},
  {estado:"PR",capitulo:"Honra e Fidelidade",nome:"Rian",tel:"5542999931409"},
  {estado:"PR",capitulo:"Marialva",nome:"",tel:"5544998135415"},
  {estado:"PR",capitulo:"Mozart Vallim",nome:"Renan",tel:"5543999020059"},
  {estado:"PR",capitulo:"Jovens Cavaleiros do Norte Pioneiro",nome:"João",tel:"5543996751133"},
  {estado:"PR",capitulo:"Filhos dos Essênios",nome:"Guilhermy Messias",tel:"5543991450081"},
  {estado:"PR",capitulo:"Jandaiense",nome:"Nicolas",tel:"5547999223478"},
  {estado:"PR",capitulo:"Jacques DeMolay",nome:"Henrico",tel:"5543998475880"},
  {estado:"PR",capitulo:"Cianorte",nome:"",tel:""},
  {estado:"PR",capitulo:"Mandaguaçu",nome:"",tel:"5544984130447"},
  {estado:"PR",capitulo:"Apolônio de Tyana",nome:"",tel:"5541992889109"},
  {estado:"PR",capitulo:"Maktub",nome:"",tel:"5544998053044"},
  {estado:"PR",capitulo:"Templários do Atlântico",nome:"",tel:"5541997523528"},
  {estado:"PR",capitulo:"Jovens da Arte Real",nome:"Miguel",tel:"5541991647302"},
  {estado:"PR",capitulo:"Justiça de Cambé",nome:"Henrique",tel:"5543991437400"},
  {estado:"PR",capitulo:"Cavaleiros do Iguassu",nome:"Nicolas",tel:"5542998358772"},
  {estado:"PR",capitulo:"Porto dos Templários",nome:"Lorenzo",tel:"5541999206760"},
  {estado:"PR",capitulo:"Alfredo Bertoldo Klas",nome:"",tel:""},
  {estado:"PR",capitulo:"Dois Vizinhos",nome:"Lorenzo",tel:"5546999034133"},
  {estado:"PR",capitulo:"Ibiporã",nome:"",tel:""},
  {estado:"PR",capitulo:"Irati",nome:"",tel:""},
  {estado:"PR",capitulo:"Sul Paranaense",nome:"Andrey",tel:"5542988831558"},
  {estado:"PR",capitulo:"Assis Chateaubriand",nome:"",tel:""},
  {estado:"PR",capitulo:"Cavaleiros do Vale de Ivaiporã",nome:"Arthur",tel:"5543988400185"},
  {estado:"RJ",capitulo:"Rio de Janeiro",nome:"",tel:""},
  {estado:"RJ",capitulo:"Barra Mansa - Rogério Gonçalves Leoni",nome:"",tel:""},
  {estado:"RJ",capitulo:"Volta Redonda - Wilton Cunha",nome:"",tel:""},
  {estado:"RJ",capitulo:"Grande Rio",nome:"",tel:""},
  {estado:"RJ",capitulo:"Guy D'Auvergnie",nome:"",tel:""},
  {estado:"RJ",capitulo:"Obreiros do Século XXI",nome:"",tel:""},
  {estado:"RJ",capitulo:"Cidade de Niteroi",nome:"",tel:""},
  {estado:"RJ",capitulo:"Agulhas Negras",nome:"",tel:""},
  {estado:"RJ",capitulo:"Gonçalense",nome:"",tel:""},
  {estado:"RJ",capitulo:"Tres Rios",nome:"",tel:""},
  {estado:"RJ",capitulo:"São João",nome:"",tel:""},
  {estado:"RJ",capitulo:"Frank Sherman Land",nome:"",tel:""},
  {estado:"RJ",capitulo:"Frank Marshall",nome:"",tel:""},
  {estado:"RJ",capitulo:"Campos dos Goytacazes",nome:"",tel:""},
  {estado:"RJ",capitulo:"Nell Land",nome:"",tel:""},
  {estado:"RJ",capitulo:"Amor e União",nome:"",tel:""},
  {estado:"RJ",capitulo:"Macaé",nome:"",tel:""},
  {estado:"RJ",capitulo:"Walt Disney",nome:"",tel:""},
  {estado:"RJ",capitulo:"Luz da Costa Verde",nome:"",tel:""},
  {estado:"RJ",capitulo:"Rio das Ostras",nome:"Gabriel",tel:"5522996141217"},
  {estado:"RJ",capitulo:"Marcos Fázio Corrêa",nome:"",tel:""},
  {estado:"RJ",capitulo:"Valenca - Visconde do Rio Preto",nome:"",tel:""},
  {estado:"RN",capitulo:"Príncipe do Seridó",nome:"Vinicius Diniz",tel:"5584996278222"},
  {estado:"RN",capitulo:"Príncipe Serrano",nome:"João Lucas",tel:"5584986662140"},
  {estado:"RN",capitulo:"Mensageiros da Paz",nome:"Bisneto",tel:"5584981337344"},
  {estado:"RN",capitulo:"Paz e Regeneração",nome:"Ruan Felipe",tel:"5584999452851"},
  {estado:"RN",capitulo:"Reis Magos",nome:"Artur Lopes",tel:"5584991014666"},
  {estado:"RN",capitulo:"Príncipes do Oeste",nome:"Pedro Arthur",tel:"5584987786878"},
  {estado:"RN",capitulo:"Príncipe Vale do Apodi",nome:"Felipe Gabriel",tel:"5584994058576"},
  {estado:"RN",capitulo:"Príncipe das Caraubeiras",nome:"Lucas Gabriel",tel:"5584999289318"},
  {estado:"RN",capitulo:"Príncipe do Alto Oeste",nome:"Kaiky Emanuel",tel:"5584999078791"},
  {estado:"RN",capitulo:"Abolição",nome:"Rhommel Liberato",tel:"5584988247542"},
  {estado:"RN",capitulo:"Príncipe das Virtudes",nome:"Murilo Henrique",tel:"5584996000049"},
  {estado:"RN",capitulo:"Areia Branca",nome:"Mateus Castro",tel:"5584981835158"},
  {estado:"RN",capitulo:"Príncipe Arcanjo",nome:"João Pedro",tel:"5584992296913"},
  {estado:"RN",capitulo:"Moacir Maurício Dantas",nome:"Kleber Kelvin",tel:"5584999116995"},
  {estado:"RN",capitulo:"Guardiões das Sete Chamas",nome:"João Gabriel",tel:"5584991912232"},
  {estado:"RN",capitulo:"União e Vitória",nome:"Victor Hugo",tel:"5584999513120"},
  {estado:"RN",capitulo:"Heróis da resistência",nome:"Arthur Gurgel",tel:"5584994981996"},
  {estado:"RN",capitulo:"Cavaleiros da Serra",nome:"XXXXXX",tel:""},
  {estado:"RN",capitulo:"Raízes da Acácia",nome:"XXXXXX",tel:""},
  {estado:"RO",capitulo:"Jorge Teixeira",nome:"",tel:""},
  {estado:"RO",capitulo:"Almerindo Ribeiro dos Santos",nome:"",tel:""},
  {estado:"RO",capitulo:"Vilhena",nome:"",tel:""},
  {estado:"RO",capitulo:"Luciano de Assis",nome:"",tel:""},
  {estado:"RO",capitulo:"Quintino Bocaiúva",nome:"",tel:""},
  {estado:"RO",capitulo:"Vila de Rondônia",nome:"",tel:""},
  {estado:"RO",capitulo:"Filhos da Estrela",nome:"",tel:""},
  {estado:"RO",capitulo:"Aluizio Pinheiro Ferreira",nome:"",tel:""},
  {estado:"RO",capitulo:"Monteiro Lobato",nome:"",tel:""},
  {estado:"RO",capitulo:"Omar Godoy",nome:"",tel:""},
  {estado:"RO",capitulo:"José Zito da Silva",nome:"",tel:""},
  {estado:"RO",capitulo:"Príncipes da Luz",nome:"",tel:""},
  {estado:"RO",capitulo:"Jean Clay",nome:"",tel:""},
  {estado:"RO",capitulo:"Paulo Roberto de Amorim",nome:"",tel:""},
  {estado:"RO",capitulo:"Yuri Rocha da Cruz e Silva",nome:"",tel:""},
  {estado:"RO",capitulo:"Herdeiros da Virtude",nome:"",tel:""},
  {estado:"RR",capitulo:"Boa Vista",nome:"Carlos",tel:"5595999020463"},
  {estado:"RR",capitulo:"Sentinelas de Caracaraí",nome:"",tel:""},
  {estado:"RR",capitulo:"Francisco Asís de Brandão",nome:"",tel:""},
  {estado:"RS",capitulo:"Pelotas",nome:"João",tel:"5553984240309"},
  {estado:"RS",capitulo:"Porto Alegre",nome:"Danilo",tel:"5551989559940"},
  {estado:"RS",capitulo:"Mariano Fedele",nome:"João",tel:"5551989337137"},
  {estado:"RS",capitulo:"Bagé",nome:"Guilherme",tel:"5553999040532"},
  {estado:"RS",capitulo:"Caxias do Sul",nome:"Leonardo",tel:"5554992636423"},
  {estado:"RS",capitulo:"Uruguaiana",nome:"Benício",tel:"5555992068339"},
  {estado:"RS",capitulo:"Pérola das Colônias",nome:"Henrique",tel:"5554999146957"},
  {estado:"RS",capitulo:"Santa Maria",nome:"André",tel:"5555991464018"},
  {estado:"RS",capitulo:"Ijuí",nome:"Rudolfo",tel:"5555997172109"},
  {estado:"RS",capitulo:"Passo Fundo",nome:"Matheus",tel:"5554984121351"},
  {estado:"RS",capitulo:"Santo Ângelo",nome:"Átila",tel:"5555996454851"},
  {estado:"RS",capitulo:"Nobres Cavaleiros do Templo",nome:"Vítor",tel:"5551999200508"},
  {estado:"RS",capitulo:"Rio Grande",nome:"Luciano",tel:"5553999505427"},
  {estado:"RS",capitulo:"Cruz Alta",nome:"João",tel:"5555991017506"},
  {estado:"RS",capitulo:"Alegrete",nome:"Reinaldo",tel:"5555999408361"},
  {estado:"RS",capitulo:"Santana do Livramento",nome:"Arthur",tel:"5555999082796"},
  {estado:"RS",capitulo:"Guaridiões das Torres",nome:"Miguel",tel:"5551996931110"},
  {estado:"RS",capitulo:"Fênix II",nome:"Isaque",tel:"5598992478718"},
  {estado:"RS",capitulo:"Escudeiros do Oriente",nome:"Pedro",tel:"5551991657447"},
  {estado:"RS",capitulo:"Templários do Sul",nome:"Pedro",tel:"5554992010751"},
  {estado:"RS",capitulo:"Sentinela das Virtudes",nome:"Matheus",tel:"5551998289099"},
  {estado:"RS",capitulo:"Cidade de São Borja",nome:"Juliano",tel:"5555991910770"},
  {estado:"RS",capitulo:"14 de Julho",nome:"Arthur",tel:"5555996311112"},
  {estado:"RS",capitulo:"Guardiões do Vale dos Sinos",nome:"Bruno",tel:"5551986517759"},
  {estado:"RS",capitulo:"Giuseppe Garibaldi",nome:"João",tel:"5554999273811"},
  {estado:"RS",capitulo:"Cavaleiros do Sol",nome:"Luis",tel:"5551998906756"},
  {estado:"RS",capitulo:"Garimpeiros das Virtudes",nome:"Kauã",tel:"5554991319866"},
  {estado:"RS",capitulo:"Capela Grande",nome:"Vitor",tel:"5551996335835"},
  {estado:"RS",capitulo:"Cavaleiros Templários do Vale do Taquari",nome:"Thiago",tel:"5551981923648"},
  {estado:"RS",capitulo:"Cachoiera",nome:"Aloísio",tel:"5551980178099"},
  {estado:"RS",capitulo:"Guardiões do Horizonte",nome:"Matheus",tel:"5555999324207"},
  {estado:"RS",capitulo:"Cavaleiros Farroupilhas",nome:"Miguel",tel:"5553999018029"},
  {estado:"RS",capitulo:"Santa Cruz",nome:"Augusto",tel:"5551996257710"},
  {estado:"RS",capitulo:"Venâncio Aires",nome:"Miguel",tel:"5551999600158"},
  {estado:"RS",capitulo:"Cruzeiro do Ponche Verde",nome:"Joaquim",tel:"5553999579865"},
  {estado:"RS",capitulo:"Cavaleiros da Fraternidade Real",nome:"Emanuel",tel:"5554999959415"},
  {estado:"RS",capitulo:"Farroupilha",nome:"João",tel:"5554992496896"},
  {estado:"RS",capitulo:"Templários de Marau",nome:"Eduardo",tel:"5564999895350"},
  {estado:"RS",capitulo:"Cavaleiros da Virtude",nome:"Rafael",tel:"5551983454556"},
  {estado:"RS",capitulo:"Arquitetos do Oriente",nome:"Bernardo",tel:"5551991776300"},
  {estado:"RS",capitulo:"Cavaleiros da Esperança",nome:"Thiago",tel:"5554992533433"},
  {estado:"RS",capitulo:"Ordem e Progresso Itaquiense",nome:"Anibal",tel:"5555996466635"},
  {estado:"RS",capitulo:"Farrapos",nome:"Emmanuel",tel:"5554991725858"},
  {estado:"RS",capitulo:"Romeu Brum Ferreira",nome:"Felipe",tel:"5554996513012"},
  {estado:"RS",capitulo:"Cavaleiros dos Vinhedos",nome:"Pedro",tel:"5554991512596"},
  {estado:"RS",capitulo:"Guardiões do Alto Uruguai",nome:"Luiz",tel:"5554996810608"},
  {estado:"RS",capitulo:"Passo do Rosário",nome:"Ricardo",tel:"5555996661032"},
  {estado:"RS",capitulo:"Filhos de Hiram Abiff",nome:"João",tel:"5554996080236"},
  {estado:"RS",capitulo:"União da Irmandade Altos da Serra",nome:"Nicolas",tel:"5554996185783"},
  {estado:"RS",capitulo:"Construtores do Saber",nome:"Guilherme",tel:"5554991005316"},
  {estado:"SC",capitulo:"Joinville",nome:"João",tel:"5547988277852"},
  {estado:"SC",capitulo:"Lages",nome:"Tiago",tel:"5549991590202"},
  {estado:"SC",capitulo:"Raízes da Fronteira",nome:"Luca",tel:"5549991567525"},
  {estado:"SC",capitulo:"Criciúma",nome:"Davi",tel:"5548991065628"},
  {estado:"SC",capitulo:"Luiz Zaguini",nome:"Bernardo",tel:"5547991908641"},
  {estado:"SC",capitulo:"São José",nome:"Bruno",tel:"5548988049802"},
  {estado:"SC",capitulo:"Ilha de Santa Catarina",nome:"Rafael",tel:"5548991088198"},
  {estado:"SC",capitulo:"Harmonia Itajaiense",nome:"Arthur",tel:"5547992860936"},
  {estado:"SC",capitulo:"Chapecó",nome:"Arthur",tel:"5549999550302"},
  {estado:"SC",capitulo:"Raulino Antunes Stefanes",nome:"Luiz",tel:"5549999275443"},
  {estado:"SC",capitulo:"Sir Miguel Ângelo Kusznievicz",nome:"Vitor",tel:"5548996279349"},
  {estado:"SC",capitulo:"São Joaquim",nome:"Pedro",tel:"5549991735246"},
  {estado:"SC",capitulo:"Mafra",nome:"Enzo",tel:"5547988312225"},
  {estado:"SC",capitulo:"Estrela do Terceiro Milênio",nome:"Emanuel",tel:"5549991741219"},
  {estado:"SC",capitulo:"Braço do Norte",nome:"Lucas",tel:"5548998535999"},
  {estado:"SC",capitulo:"Xanxerê",nome:"Vicente",tel:"5549991209254"},
  {estado:"SC",capitulo:"Laguna",nome:"Antonio",tel:"5548998130507"},
  {estado:"SC",capitulo:"Luz do Oriente de Brusque",nome:"João",tel:"5547992192005"},
  {estado:"SC",capitulo:"Palhoça",nome:"Arthur",tel:"5549991122022"},
  {estado:"SC",capitulo:"Joaçaba",nome:"Lucas",tel:"5549999412498"},
  {estado:"SC",capitulo:"Balneário Camboriú",nome:"Cauã",tel:"5547997366942"},
  {estado:"SC",capitulo:"Imbituba",nome:"Arthur",tel:"5548999527376"},
  {estado:"SC",capitulo:"Ary Luiz Dalazen",nome:"Gustavo",tel:"5549999588450"},
  {estado:"SC",capitulo:"Concórdia",nome:"Arthur",tel:"5549991164502"},
  {estado:"SC",capitulo:"Vale das Acácias",nome:"João",tel:"5547992468472"},
  {estado:"SC",capitulo:"Orleans",nome:"Hugo",tel:"5548991247148"},
  {estado:"SC",capitulo:"XV de Novembro",nome:"Álvaro",tel:"5548996531844"},
  {estado:"SC",capitulo:"Rio Negrinho",nome:"Bruno",tel:"5547933861773"},
  {estado:"SC",capitulo:"São Francisco do Sul",nome:"João",tel:"5547999028163"},
  {estado:"SC",capitulo:"Itapoá",nome:"Lucas",tel:"5547992159002"},
  {estado:"SC",capitulo:"Templários da Liberdade",nome:"Breno",tel:"5549998311038"},
  {estado:"SC",capitulo:"Cavaleiros do Vale",nome:"Felipe",tel:"5547996045300"},
  {estado:"SC",capitulo:"Ottokar Doerffel",nome:"Mateus",tel:"5569984037753"},
  {estado:"SC",capitulo:"Hercílio Luz",nome:"Lucas",tel:"5548991116020"},
  {estado:"SC",capitulo:"Companheirismo e Fidelidade",nome:"Henrique",tel:"5549998097878"},
  {estado:"SC",capitulo:"Vale das Videiras",nome:"Matheus",tel:"5549991256304"},
  {estado:"SE",capitulo:"Sergipe D'el Rey",nome:"Luiz Carlos",tel:"5579999445157"},
  {estado:"SE",capitulo:"Tio José Vieira Filho",nome:"Rafael",tel:"5582981507135"},
  {estado:"SE",capitulo:"Itabaiana",nome:"Fred",tel:"5579996886797"},
  {estado:"SE",capitulo:"Cavaleiros de Schebna",nome:"Duan",tel:"5579999009175"},
  {estado:"SE",capitulo:"Professora Zenilde Melo Dias",nome:"Eduardo",tel:"5579974008087"},
  {estado:"SP",capitulo:"São Vicente",nome:"Gabriel",tel:"5513996600418"},
  {estado:"SP",capitulo:"São Paulo",nome:"Aquiles Vinicius",tel:"5511962355505"},
  {estado:"SP",capitulo:"Grande Campinas",nome:"Gabriel José",tel:"5519995062707"},
  {estado:"SP",capitulo:"São José do Rio Preto",nome:"João Pedro",tel:"5517981876467"},
  {estado:"SP",capitulo:"Estrella d'Oeste",nome:"Pablo",tel:"5516997715332"},
  {estado:"SP",capitulo:"Fernandópolis",nome:"Matheus",tel:"5517988394517"},
  {estado:"SP",capitulo:"Juventude de Catanduva",nome:"Guilherme Mateus",tel:"5517996596602"},
  {estado:"SP",capitulo:"Carlos Fernandes de Paiva",nome:"Daniel",tel:"5514996145495"},
  {estado:"SP",capitulo:"Norberto Honorato Prestes",nome:"Nicolas",tel:"5516992563785"},
  {estado:"SP",capitulo:"João Ramalho",nome:"Guilherme Henrique",tel:"5511962491674"},
  {estado:"SP",capitulo:"Mocidade Araçatubense",nome:"Guilherme",tel:"5518991218121"},
  {estado:"SP",capitulo:"Fraternidade e Carinho",nome:"Pedro",tel:"5517992073656"},
  {estado:"SP",capitulo:"Mont Salvat",nome:"Miguel",tel:"5518998163907"},
  {estado:"SP",capitulo:"Estrela de Itaquera",nome:"João Vitor",tel:"5511994138240"},
  {estado:"SP",capitulo:"Fraternidade Paulista",nome:"Joaquim",tel:"5517981850174"},
  {estado:"SP",capitulo:"Pássaros da Liberdade",nome:"Miguel",tel:"5516997101875"},
  {estado:"SP",capitulo:"Bebedouro",nome:"Luiz Roberto",tel:"5517991776737"},
  {estado:"SP",capitulo:"Cavaleiros da Nova Era",nome:"Carlos Eduardo",tel:"5516992966982"},
  {estado:"SP",capitulo:"Acácia Guairense",nome:"Filippo",tel:"5517992707616"},
  {estado:"SP",capitulo:"Araras",nome:"Lucas",tel:"5519999164167"},
  {estado:"SP",capitulo:"Rodolpho José Munhoz",nome:"Otávio",tel:"5516993048411"},
  {estado:"SP",capitulo:"Juarez Neri Antonio Pereira",nome:"Rene",tel:"5511981553654"},
  {estado:"SP",capitulo:"Fraternidade Olimpiense",nome:"Leonardo",tel:"5517997147617"},
  {estado:"SP",capitulo:"Assis Célio Rossini Netto",nome:"Caius Cesar",tel:"5518997343291"},
  {estado:"SP",capitulo:"Luz do Oriente",nome:"Khael",tel:"5511950166004"},
  {estado:"SP",capitulo:"Sementes da Acácia",nome:"Gustavo Miguel",tel:"5517997675451"},
  {estado:"SP",capitulo:"Vale da Luz",nome:"André",tel:"5517996452927"},
  {estado:"SP",capitulo:"Luzes do Amanhã",nome:"Yan",tel:"5517991853098"},
  {estado:"SP",capitulo:"Santos",nome:"Miguel Joaquim",tel:"5513996712492"},
  {estado:"SP",capitulo:"Cruzeiro do Sul",nome:"João Pedro",tel:"5517992716436"},
  {estado:"SP",capitulo:"União Joaquinense",nome:"Gustavo",tel:"5516992863782"},
  {estado:"SP",capitulo:"Força Jovem de Guaraci",nome:"Cristian",tel:"5517981871419"},
  {estado:"SP",capitulo:"União Fraternal",nome:"Pedro",tel:"5516999972213"},
  {estado:"SP",capitulo:"Marilia",nome:"Enzo",tel:"5514996802009"},
  {estado:"SP",capitulo:"Danilo Edmir Trevisan",nome:"XXXX",tel:""},
  {estado:"SP",capitulo:"Mauro Lumasini",nome:"Iago",tel:"5511995868998"},
  {estado:"SP",capitulo:"Eterna Juventude",nome:"Guilherme",tel:"5519997403770"},
  {estado:"SP",capitulo:"Juventude Presente e Futuro de Campos do Jordão",nome:"Lucas",tel:"5512997983102"},
  {estado:"SP",capitulo:"Paz e Progresso",nome:"João Pedro",tel:"5518998152094"},
  {estado:"SP",capitulo:"Presidente Venceslau",nome:"Vitor Udson",tel:"5518988086400"},
  {estado:"SP",capitulo:"Taubaté",nome:"Vitor Gabriel",tel:"5512991838365"},
  {estado:"SP",capitulo:"Libero Badaró",nome:"Jonas",tel:"5516996089353"},
  {estado:"SP",capitulo:"Praia Grande",nome:"João Victor",tel:"5513988358587"},
  {estado:"SP",capitulo:"Fidelidade Guararapense",nome:"Matheus",tel:"5518991547466"},
  {estado:"SP",capitulo:"Estrela de Ibitinga",nome:"Vicente",tel:"5516981930427"},
  {estado:"SP",capitulo:"Hiram Abif",nome:"Jamaal",tel:"5513981176663"},
  {estado:"SP",capitulo:"Cavaleiros das Sete Virtudes",nome:"Felippo",tel:"5519997165008"},
  {estado:"SP",capitulo:"União de Itapeva",nome:"Davi",tel:"5515996597190"},
  {estado:"SP",capitulo:"Responsabilidade e Saber",nome:"Vitor",tel:"5516981392533"},
  {estado:"SP",capitulo:"São José dos Campos",nome:"XXXX",tel:""},
  {estado:"SP",capitulo:"Fé e Perseverança",nome:"Emanuel",tel:"5511939341071"},
  {estado:"SP",capitulo:"Cavaleiros do Oriente",nome:"Eduardo",tel:"5519996199503"},
  {estado:"SP",capitulo:"Templários da Justiça",nome:"Lucas José",tel:"5519997600719"},
  {estado:"SP",capitulo:"Monte Moriah",nome:"Vinicius",tel:"5514920004832"},
  {estado:"SP",capitulo:"Tio Gilton Dourado Cardoso",nome:"Pedro Henrique",tel:"5518991283897"},
  {estado:"SP",capitulo:"Adamantina",nome:"Renan",tel:"5518996827158"},
  {estado:"SP",capitulo:"Ordem e Progresso",nome:"Enzo",tel:"5519991788265"},
  {estado:"SP",capitulo:"Caçapava",nome:"XXXX",tel:""},
  {estado:"SP",capitulo:"Limeira",nome:"Gabriel",tel:"5519981216650"},
  {estado:"SP",capitulo:"Cavaleiros do Templo de Itapetininga",nome:"Nicolas",tel:"5515998325896"},
  {estado:"SP",capitulo:"Guardiões de Mogi das Cruzes",nome:"Leonardo",tel:"5511993532721"},
  {estado:"SP",capitulo:"Estrela Noroeste do Brasil",nome:"XXXX",tel:""},
  {estado:"SP",capitulo:"José Carlos Lopes Anselmo",nome:"Matheus Vinícius",tel:"5512997611907"},
  {estado:"SP",capitulo:"Mahatma Gandhi",nome:"Lucas",tel:"5518998249063"},
  {estado:"SP",capitulo:"Geoffroy de Saint Omer",nome:"Leonardo",tel:"5511956997403"},
  {estado:"SP",capitulo:"Perfeição Filosófica",nome:"Caique",tel:"5517988307469"},
  {estado:"SP",capitulo:"Milton Alves Correa",nome:"Gabriel",tel:"5512981722268"},
  {estado:"SP",capitulo:"Baluartes da Luz para a Juventude",nome:"Pedro",tel:"5512997649738"},
  {estado:"SP",capitulo:"Cavaleiros do Oeste Paulista",nome:"Caua",tel:"5518997362130"},
  {estado:"SP",capitulo:"Guardiões da Coroa",nome:"André",tel:"5515996003462"},
  {estado:"SP",capitulo:"Cavaleiros da Luz",nome:"Pedro Henrique",tel:"5516991838736"},
  {estado:"SP",capitulo:"Aliança de Suzano",nome:"Vinícius",tel:"5511947965414"},
  {estado:"SP",capitulo:"Mário Covas Júnior",nome:"João Vitor",tel:"5511998881888"},
  {estado:"SP",capitulo:"São Sebastião",nome:"XXXX",tel:""},
  {estado:"SP",capitulo:"Cavaleiros Templários da Major Braga",nome:"Miguel",tel:"5519989435504"},
  {estado:"SP",capitulo:"Juventude Barbarense",nome:"Arthur",tel:"5519991591998"},
  {estado:"SP",capitulo:"Alphaville",nome:"Pedro Antônio",tel:"5511940258930"},
  {estado:"SP",capitulo:"União, Esperança e Luz",nome:"Othavio Augusto",tel:"5519994626141"},
  {estado:"SP",capitulo:"União Fraterna de Tupã",nome:"Caio Gabriel",tel:"5514998507413"},
  {estado:"SP",capitulo:"Araraquara",nome:"Júlio Augusto",tel:"5516997948299"},
  {estado:"SP",capitulo:"19 de Junho",nome:"Enzo",tel:"5516997961514"},
  {estado:"SP",capitulo:"Presidente Prudente",nome:"Adriano",tel:"5518996881217"},
  {estado:"SP",capitulo:"Jales",nome:"Vitor",tel:"5517997520551"},
  {estado:"SP",capitulo:"Orígenes Lessa",nome:"Pedro Henrique",tel:"5514998559940"},
  {estado:"SP",capitulo:"Águias do Oriente",nome:"João Pedro",tel:"5516982187233"},
  {estado:"SP",capitulo:"Wolfgang Amadeus Mozart",nome:"Danilo Renan",tel:"5511974013208"},
  {estado:"SP",capitulo:"Tríade de Guarulhos",nome:"Guilherme",tel:"5511964145729"},
  {estado:"SP",capitulo:"Jovens Templários de Sorocaba",nome:"Daniel",tel:"5515998454368"},
  {estado:"SP",capitulo:"Cavaleiros da Luz de Tatuí",nome:"Thiago",tel:"5515981000340"},
  {estado:"SP",capitulo:"Fraternidade de Santos",nome:"João Gabriel",tel:"5513991251906"},
  {estado:"SP",capitulo:"Palmital",nome:"João Gabryel",tel:"5518996483126"},
  {estado:"SP",capitulo:"Marco Antônio Líbano dos Santos",nome:"Gabriel",tel:"5519989761266"},
  {estado:"SP",capitulo:"Filhos da Esperança",nome:"Leonardo",tel:"5519997921112"},
  {estado:"SP",capitulo:"Juventude e União de Franca",nome:"Leonardo",tel:"5516993030337"},
  {estado:"SP",capitulo:"Pedro Durval Guitti",nome:"João Vitor",tel:"5514997279449"},
  {estado:"SP",capitulo:"Barão de Mauá",nome:"Marcio Adriano",tel:"5511971922825"},
  {estado:"SP",capitulo:"Era de Aquarius",nome:"Enzo",tel:"5514997374504"},
  {estado:"SP",capitulo:"Asas da Liberdade",nome:"Heitor",tel:"5517992675024"},
  {estado:"SP",capitulo:"Juventude Fraterna II",nome:"Gustavo",tel:"5519993720382"},
  {estado:"SP",capitulo:"Cavaleiros da Paz Perfeita",nome:"Eduardo",tel:"5516994384804"},
  {estado:"SP",capitulo:"Guardiões do Templo",nome:"Cesar Augusto",tel:"5514998909466"},
  {estado:"SP",capitulo:"Frank Shermann Land",nome:"Arthur",tel:"5511910995997"},
  {estado:"SP",capitulo:"Cosmópolis",nome:"Michel Enrique",tel:"5519999110024"},
  {estado:"SP",capitulo:"Cavaleiros do Templo",nome:"Yago",tel:"5511993400680"},
  {estado:"SP",capitulo:"Gênesis Piedade",nome:"Lucas",tel:"5515991652461"},
  {estado:"SP",capitulo:"Nova América",nome:"Rafael",tel:"5514991663835"},
  {estado:"SP",capitulo:"Cavaleiros da Santa Fé",nome:"Rafael Rogério",tel:"5517997479049"},
  {estado:"SP",capitulo:"Dragões da Juventude",nome:"Weverson",tel:"5519974202790"},
  {estado:"SP",capitulo:"Cavaleiros da Juventude",nome:"Vitor",tel:"5516993066126"},
  {estado:"SP",capitulo:"Cavaleiros do Parque Ribeirão Preto",nome:"Arthur",tel:"5516996276124"},
  {estado:"SP",capitulo:"Nobres Cavaleiros da Sagrada Ordem do Templo",nome:"José Marcelo",tel:"5515976008046"},
  {estado:"SP",capitulo:"Eurípedes Marques de Oliveira",nome:"Kauan",tel:"5511971317349"},
  {estado:"SP",capitulo:"Jarbas Tadeu de Freitas",nome:"Matheus",tel:"5511937265879"},
  {estado:"SP",capitulo:"Fé - Equilíbrio",nome:"Pedro",tel:"5511971093371"},
  {estado:"SP",capitulo:"Virgílio Nascimento",nome:"Lucas",tel:"5511978722902"},
  {estado:"SP",capitulo:"Filhos da Luz",nome:"Rafael",tel:"5519993457477"},
  {estado:"SP",capitulo:"Jovens Cavaleiros de Utu-Guaçu",nome:"Guilherme",tel:"5511952499896"},
  {estado:"SP",capitulo:"Guerreiros da Luz",nome:"João Antônio",tel:"5519984364328"},
  {estado:"SP",capitulo:"Jovens Cavaleiros de Ourinhos",nome:"João Gabriel",tel:"5514996134231"},
  {estado:"SP",capitulo:"Ivair Salomão Liboni",nome:"Lucas",tel:"5518996987465"},
  {estado:"SP",capitulo:"Juventude Paulistana",nome:"Ryan",tel:"5511957000956"},
  {estado:"SP",capitulo:"Eterna Luz",nome:"Bruno Henrique",tel:"5519994979115"},
  {estado:"SP",capitulo:"Fidelidade e Renovação",nome:"Frederico",tel:"5517981671807"},
  {estado:"SP",capitulo:"Guardiões das Virtudes de Penápolis",nome:"XXXX",tel:""},
  {estado:"SP",capitulo:"União Fraterna",nome:"XXXX",tel:""},
  {estado:"SP",capitulo:"Guardiões das Sete Virtudes",nome:"Amadeu",tel:"5519995570036"},
  {estado:"SP",capitulo:"Acácia da Mantiqueira",nome:"Enzo",tel:"5519997262540"},
  {estado:"SP",capitulo:"Piracicaba",nome:"Murilo",tel:"5519984517989"},
  {estado:"SP",capitulo:"Tio Manoel Martins Filho",nome:"Pedro Henrique",tel:"5515997253338"},
  {estado:"SP",capitulo:"Cavaleiros Templários da União de Pirassununga",nome:"Heitor",tel:"5519997123578"},
  {estado:"SP",capitulo:"Grandes Lagos",nome:"Raul",tel:"5518996961015"},
  {estado:"SP",capitulo:"Cavaleiros do Sol II",nome:"Vitor",tel:"5518981984094"},
  {estado:"SP",capitulo:"João Luiz Trevelin",nome:"XXXX",tel:""},
  {estado:"SP",capitulo:"União da Alta Paulista",nome:"Gustavo",tel:"5518998101864"},
  {estado:"SP",capitulo:"Guillaume de Sonnac",nome:"XXXX",tel:""},
  {estado:"SP",capitulo:"Cavaleiros da Terra Rasgada",nome:"Eduardo",tel:"5515997276326"},
  {estado:"SP",capitulo:"Igualdade",nome:"Abiel",tel:"5516992918746"},
  {estado:"SP",capitulo:"União e Trabalho",nome:"Carlos Arthur",tel:"5517992573226"},
  {estado:"SP",capitulo:"Luz Nascente",nome:"João Vitor",tel:"5518988033874"},
  {estado:"SP",capitulo:"Cavaleiros de Guarulhos",nome:"Guillherme",tel:"5511962511585"},
  {estado:"SP",capitulo:"Cotia",nome:"Lucas",tel:"5511969763752"},
  {estado:"SP",capitulo:"Cidade Azul",nome:"Matheus",tel:"5519991544627"},
  {estado:"SP",capitulo:"Cavaleiros de São João Batista",nome:"Pedro Luiz",tel:"5511940058040"},
  {estado:"SP",capitulo:"Cavaleiros da Cruz de Lorena",nome:"Miguel",tel:"5512991334720"},
  {estado:"SP",capitulo:"Dino Antônio Nicolosi",nome:"Antônio Escorcio",tel:"5518997152056"},
  {estado:"SP",capitulo:"Nascente das Sete Virtudes",nome:"João Guilherme",tel:"5519971003374"},
  {estado:"SP",capitulo:"Templários da Fronteira",nome:"Davi",tel:"5515991776961"},
  {estado:"SP",capitulo:"Chama Imortal",nome:"João Gabriel",tel:"5514988351444"},
  {estado:"SP",capitulo:"Vale do Futuro",nome:"Lucas",tel:"5513996339785"},
  {estado:"SP",capitulo:"Cruzados de Indaiá",nome:"XXXX",tel:""},
  {estado:"SP",capitulo:"Príncipes da Paz",nome:"Vinícius",tel:"5517996272702"},
  {estado:"SP",capitulo:"Caetano Nacarato",nome:"João",tel:"5511945539582"},
  {estado:"SP",capitulo:"União e Liberdade",nome:"Felipe Maycon",tel:"5516982163447"},
  {estado:"TO",capitulo:"Tocantins",nome:"",tel:""},
  {estado:"TO",capitulo:"Esperança Araguaína",nome:"",tel:""},
  {estado:"TO",capitulo:"Gurupi",nome:"",tel:""},
  {estado:"TO",capitulo:"Novos Templários de Guaraí",nome:"",tel:""},
  {estado:"TO",capitulo:"Defensores da Juventude de Colinas",nome:"",tel:""},
  {estado:"TO",capitulo:"Servidores de Palmas",nome:"",tel:""},
  {estado:"TO",capitulo:"Antônio Lemos Cabral",nome:"",tel:""},
];

const STORAGE_KEY = "op-campaign-2026-v2";
const POLL_MS = 5000;
const LOCK_MS = 3000;

const MESSAGE = (name) =>
  `Fala, ${name}! Tudo bem? Me chamo Widney Gomes e faço parte da chapa "Ordem em Progresso", candidata ao Gabinete Nacional 2026/2027.\n\nEstou lhe enviando nosso Plano de Gestão idealizado e pensado em cada DeMolay Ativo espalhado pelo país.\n\nVenha com a gente fazer parte do Time do Progresso! ❤️🇧🇷`;

const ESTADOS = [...new Set(CONTACTS.map(c => c.estado))].sort();

async function storageGet() {
  try { const r = await window.storage.get(STORAGE_KEY, true); return r ? JSON.parse(r.value) : {}; }
  catch { return {}; }
}
async function storageSet(data) {
  try { await window.storage.set(STORAGE_KEY, JSON.stringify(data), true); } catch {}
}

export default function App() {
  const [sent, setSent] = useState({});
  const [filter, setFilter] = useState("all");
  const [estado, setEstado] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [lastSync, setLastSync] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const sentRef = useRef({});
  const lockUntil = useRef(0);

  const commit = (data) => { sentRef.current = data; setSent({...data}); };

  const poll = useCallback(async (force=false) => {
    if (!force && Date.now() < lockUntil.current) return;
    setSyncing(true);
    const data = await storageGet();
    commit(data); setLastSync(new Date()); setLoading(false); setSyncing(false);
  }, []);

  useEffect(() => { poll(true); const id = setInterval(() => poll(), POLL_MS); return () => clearInterval(id); }, [poll]);

  const persist = async (next) => { lockUntil.current = Date.now()+LOCK_MS; commit(next); await storageSet(next); setLastSync(new Date()); };
  const toggle = (idx) => { const n={...sentRef.current}; if(n[idx]) delete n[idx]; else n[idx]=new Date().toLocaleString("pt-BR"); persist(n); };
  const markSent = (idx) => { if(sentRef.current[idx]) return; persist({...sentRef.current,[idx]:new Date().toLocaleString("pt-BR")}); };
  const resetAll = () => { if(!confirm("Resetar tudo?")) return; persist({}); };

  const sentCount = Object.keys(sent).length;
  const total = CONTACTS.length;
  const pct = Math.round((sentCount/total)*100);

  // Stats per selected state
  const stateContacts = estado==="all" ? CONTACTS : CONTACTS.filter(c=>c.estado===estado);
  const stateSent = stateContacts.filter((_,i)=>sent[CONTACTS.indexOf(stateContacts[i])]).length; // recalc below
  const stateSentCount = stateContacts.filter(c=>sent[CONTACTS.indexOf(c)]).length;
  const statePct = stateContacts.length ? Math.round((stateSentCount/stateContacts.length)*100) : 0;

  const filtered = CONTACTS.filter((c,i) => {
    if (estado!=="all" && c.estado!==estado) return false;
    const isSent=!!sent[i];
    if (filter==="sent" && !isSent) return false;
    if (filter==="pending" && !isSent && false) return false; // placeholder
    if (filter==="pending" && isSent) return false;
    const q=search.toLowerCase();
    if (q && !c.nome.toLowerCase().includes(q) && !c.capitulo.toLowerCase().includes(q)) return false;
    return true;
  });

  const bg = (isSent) => isSent ? "#f0faf4" : "white";

  if (loading) return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",background:"#f7f8fc",flexDirection:"column",gap:16}}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{width:40,height:40,border:"4px solid #002776",borderTopColor:"transparent",borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>
      <p style={{fontFamily:"sans-serif",color:"#7a7f9a",fontSize:14}}>Carregando dados compartilhados...</p>
    </div>
  );

  return (
    <div style={{fontFamily:"'DM Sans',sans-serif",background:"#f7f8fc",minHeight:"100vh",color:"#1a1a2e"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes spin{to{transform:rotate(360deg)}} @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        *{box-sizing:border-box;margin:0;padding:0}
        .trow:hover td{background:#eef2ff!important} .wabtn:hover{background:#128C7E!important;transform:translateY(-1px)}
        select{appearance:none;-webkit-appearance:none;}
      `}</style>

      {/* Header */}
      <div style={{background:"linear-gradient(135deg,#002776,#003fa0)",color:"white",padding:"20px 24px",display:"flex",alignItems:"center",gap:14,position:"sticky",top:0,zIndex:100,boxShadow:"0 4px 20px rgba(0,39,118,.3)"}}>
        <div style={{display:"flex",flexDirection:"column",width:5,height:40,borderRadius:3,overflow:"hidden",flexShrink:0}}>
          <div style={{flex:1,background:"#009c3b"}}/><div style={{flex:1,background:"#ffdf00"}}/><div style={{flex:1,background:"#001f5b"}}/>
        </div>
        <div style={{flex:1}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.3rem",fontWeight:700}}>Ordem em Progresso</div>
          <div style={{fontSize:"0.75rem",opacity:.7,marginTop:2,fontWeight:300}}>Campanha WhatsApp · Gabinete Nacional 2026/2027</div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,fontSize:"0.72rem",opacity:.9}}>
          <div style={{width:8,height:8,borderRadius:"50%",background:syncing?"#ffdf00":"#00c853",animation:syncing?"pulse 0.8s ease infinite":"none"}}/>
          <span>{syncing?"Sincronizando...":lastSync?`Sync ${lastSync.toLocaleTimeString("pt-BR")}`:""}</span>
          <button onClick={()=>poll(true)} style={{background:"rgba(255,255,255,.15)",border:"none",color:"white",padding:"3px 9px",borderRadius:50,cursor:"pointer",fontSize:"0.72rem"}}>↺</button>
        </div>
      </div>

      {/* Shared notice */}
      <div style={{background:"#e8f4fd",borderBottom:"1px solid #bee3f8",padding:"8px 24px",fontSize:"0.78rem",color:"#1a5276"}}>
        🌐 <strong>Dados compartilhados</strong> — todos com acesso veem e atualizam em tempo real · Sincroniza a cada {POLL_MS/1000}s
      </div>

      {/* Global stats */}
      <div style={{display:"flex",gap:8,padding:"12px 24px",background:"white",borderBottom:"1px solid #e2e6f0",flexWrap:"wrap",alignItems:"center"}}>
        <div style={{fontSize:"0.78rem",fontWeight:600,color:"#002776",marginRight:4}}>🌎 Nacional:</div>
        {[["Total",total,"#eef1ff","#002776"],["Enviados ✓",sentCount,"#d4edda","#155724"],["Pendentes",total-sentCount,"#fff3cd","#856404"]].map(([l,n,bg2,c])=>(
          <div key={l} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 13px",borderRadius:50,background:bg2,color:c,fontSize:"0.8rem",fontWeight:500}}>
            <span style={{fontWeight:700}}>{n}</span>{l}
          </div>
        ))}
        <div style={{marginLeft:"auto",height:6,width:140,background:"#e2e6f0",borderRadius:99,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#009c3b,#00c853)",borderRadius:99,transition:"width .5s"}}/>
        </div>
        <span style={{fontSize:"0.78rem",fontWeight:600,color:"#009c3b"}}>{pct}%</span>
      </div>

      {/* State filter bar */}
      <div style={{background:"white",borderBottom:"2px solid #e2e6f0",padding:"0 24px",display:"flex",gap:0,overflowX:"auto",scrollbarWidth:"none"}}>
        <style>{`.stbtn::-webkit-scrollbar{display:none}`}</style>
        {["all",...ESTADOS].map(e => {
          const cnt = e==="all" ? CONTACTS.length : CONTACTS.filter(c=>c.estado===e).length;
          const snt = e==="all" ? sentCount : CONTACTS.filter(c=>c.estado===e&&sent[CONTACTS.indexOf(c)]).length;
          const isActive = estado===e;
          return (
            <button key={e} onClick={()=>setEstado(e)} style={{
              padding:"12px 16px",border:"none",borderBottom:isActive?"3px solid #002776":"3px solid transparent",
              background:"transparent",cursor:"pointer",fontFamily:"inherit",fontSize:"0.82rem",fontWeight:isActive?600:400,
              color:isActive?"#002776":"#555",whiteSpace:"nowrap",transition:"all .15s",display:"flex",flexDirection:"column",alignItems:"center",gap:2
            }}>
              <span>{e==="all"?"🇧🇷 Todos":e}</span>
              <span style={{fontSize:"0.65rem",color:isActive?"#009c3b":"#aaa",fontWeight:500}}>{snt}/{cnt}</span>
            </button>
          );
        })}
      </div>

      {/* State progress + controls */}
      <div style={{padding:"12px 24px 0",background:"white",borderBottom:"1px solid #e2e6f0"}}>
        {estado!=="all" && (
          <div style={{marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.75rem",color:"#7a7f9a",marginBottom:5}}>
              <span>Progresso — {estado}</span><span style={{fontWeight:600,color:"#009c3b"}}>{statePct}% ({stateSentCount}/{stateContacts.length})</span>
            </div>
            <div style={{height:7,background:"#e2e6f0",borderRadius:99,overflow:"hidden"}}>
              <div style={{height:"100%",width:`${statePct}%`,background:"linear-gradient(90deg,#009c3b,#00c853)",borderRadius:99,transition:"width .5s"}}/>
            </div>
          </div>
        )}
        <div style={{display:"flex",gap:8,paddingBottom:12,flexWrap:"wrap",alignItems:"center"}}>
          {[["all","Todos"],["sent","✓ Enviados"],["pending","⏳ Pendentes"]].map(([f,label])=>(
            <button key={f} onClick={()=>setFilter(f)} style={{padding:"5px 14px",borderRadius:50,border:"1.5px solid",cursor:"pointer",fontFamily:"inherit",fontSize:"0.8rem",fontWeight:500,transition:"all .15s",borderColor:filter===f?"#002776":"#e2e6f0",background:filter===f?"#002776":"white",color:filter===f?"white":"#1a1a2e"}}>{label}</button>
          ))}
          <button onClick={resetAll} style={{padding:"5px 12px",borderRadius:50,border:"1.5px solid #dc3545",background:"white",color:"#dc3545",fontFamily:"inherit",fontSize:"0.8rem",fontWeight:500,cursor:"pointer"}}>↺ Resetar</button>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Buscar irmão ou capítulo..." style={{marginLeft:"auto",padding:"5px 13px",borderRadius:50,border:"1.5px solid #e2e6f0",fontFamily:"inherit",fontSize:"0.8rem",outline:"none",width:220}}/>
        </div>
      </div>

      {/* Table */}
      <div style={{padding:"16px 24px",overflowX:"auto"}}>
        <div style={{fontSize:"0.78rem",color:"#7a7f9a",marginBottom:8}}>Mostrando <strong>{filtered.length}</strong> capítulo(s)</div>
        <table style={{width:"100%",borderCollapse:"collapse",background:"white",borderRadius:12,overflow:"hidden",boxShadow:"0 4px 24px rgba(0,39,118,.08)"}}>
          <thead>
            <tr style={{background:"#002776",color:"white"}}>
              {["UF","Capítulo","Irmão","Telefone","WhatsApp","Status","✓"].map(h=>(
                <th key={h} style={{padding:"11px 12px",textAlign:"left",fontSize:"0.75rem",fontWeight:600,letterSpacing:"0.04em",textTransform:"uppercase",whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length===0
              ? <tr><td colSpan={7} style={{textAlign:"center",padding:48,color:"#7a7f9a"}}>Nenhum registro encontrado.</td></tr>
              : filtered.map(c=>{
                  const idx=CONTACTS.indexOf(c);
                  const isSent=!!sent[idx];
                  const hasPhone=c.tel&&!c.tel.includes("X")&&c.tel.length>5;
                  const waUrl=hasPhone?`https://wa.me/${c.tel}?text=${encodeURIComponent(MESSAGE(c.nome||c.capitulo))}`:"#";
                  const rbg=isSent?"#f0faf4":"white";
                  return (
                    <tr key={idx} className="trow" style={{borderBottom:"1px solid #e2e6f0"}}>
                      <td style={{padding:"10px 12px",background:rbg}}>
                        <span style={{background:"#002776",color:"white",fontSize:"0.66rem",fontWeight:700,padding:"2px 6px",borderRadius:4}}>{c.estado}</span>
                      </td>
                      <td style={{padding:"10px 12px",fontSize:"0.84rem",background:rbg,maxWidth:220}}>{c.capitulo}</td>
                      <td style={{padding:"10px 12px",fontSize:"0.84rem",fontWeight:600,background:rbg,whiteSpace:"nowrap"}}>{c.nome||"—"}</td>
                      <td style={{padding:"10px 12px",fontFamily:"monospace",fontSize:"0.78rem",color:hasPhone?"#7a7f9a":"#ccc",fontStyle:hasPhone?"normal":"italic",background:rbg}}>{hasPhone?c.tel:"Sem número"}</td>
                      <td style={{padding:"10px 12px",background:rbg}}>
                        {hasPhone
                          ?<a className="wabtn" href={waUrl} target="_blank" rel="noreferrer" onClick={()=>markSent(idx)} style={{display:"inline-flex",alignItems:"center",gap:5,padding:"5px 11px",background:"#25D366",color:"white",borderRadius:50,textDecoration:"none",fontSize:"0.76rem",fontWeight:600,transition:"all .15s",whiteSpace:"nowrap"}}>📲 Enviar</a>
                          :<span style={{display:"inline-flex",alignItems:"center",gap:4,padding:"5px 11px",background:"#eee",color:"#aaa",borderRadius:50,fontSize:"0.76rem",fontWeight:600}}>📵 S/N</span>
                        }
                      </td>
                      <td style={{padding:"10px 12px",background:rbg}}>
                        <span style={{display:"inline-block",padding:"2px 9px",borderRadius:50,fontSize:"0.71rem",fontWeight:600,background:isSent?"#d4edda":"#fff3cd",color:isSent?"#155724":"#856404",whiteSpace:"nowrap"}}>
                          {isSent?"✓ Enviado":"⏳ Pendente"}
                        </span>
                        {isSent&&<div style={{fontSize:"0.68rem",color:"#7a7f9a",marginTop:2}}>{sent[idx]}</div>}
                      </td>
                      <td style={{padding:"10px 12px",textAlign:"center",background:rbg}}>
                        <input type="checkbox" checked={isSent} onChange={()=>toggle(idx)} style={{width:17,height:17,accentColor:"#009c3b",cursor:"pointer"}}/>
                      </td>
                    </tr>
                  );
                })
            }
          </tbody>
        </table>
      </div>

      <div style={{textAlign:"center",padding:"14px",fontSize:"0.7rem",color:"#7a7f9a",borderTop:"1px solid #e2e6f0"}}>
        Ordem em Progresso · Widney Gomes · Gabinete Nacional DeMolay 2026/2027
      </div>
    </div>
  );
}
