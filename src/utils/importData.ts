import { supabase } from '../lib/supabase';

interface CompetitionImport {
  country: string;
  name: string;
  total_games: number;
  games_per_date: string;
  tier: string;
  official_source: string;
  soccerway: string;
  dsg: string;
  start_date: string;
  end_date: string;
  confederation: string;
}

const competitions: CompetitionImport[] = [
  { country: 'Africa', name: 'Africa Cup of Nation', total_games: 52, games_per_date: '12', tier: 'Fixtures and results', official_source: 'https://www.cafonline.com/caf-africa-cup-of-nations/', soccerway: '2025', dsg: '2025', start_date: '2025-12-21', end_date: '2026-01-18', confederation: 'CAF' },
  { country: 'Argentina', name: 'Argentine Primera Division', total_games: 378, games_per_date: '14', tier: '1', official_source: 'https://www.ligaprofesional.ar/', soccerway: 'Link to season 2025', dsg: 'Link to season 2025', start_date: '2025-01-23', end_date: '2025-12-13', confederation: 'CONMEBOL' },
  { country: 'Australia', name: 'Australian A-League', total_games: 163, games_per_date: '6', tier: '1', official_source: 'https://aleagues.com.au/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-10-17', end_date: '2026-05-31', confederation: 'AFC' },
  { country: 'Australia', name: 'FFA Cup', total_games: 31, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://australiacup.com.au/', soccerway: 'Season 2025', dsg: 'Season 2025', start_date: '2025-01-31', end_date: '2025-10-04', confederation: 'AFC' },
  { country: 'Austria', name: 'OFB Cup', total_games: 63, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://www.oefb.tv/de/maenner/uniqa-oefb-cup', soccerway: 'Season 2025', dsg: 'Season 2025', start_date: '2025-07-25', end_date: '2026-05-01', confederation: 'UEFA' },
  { country: 'Brazil', name: 'Brazil Serie A', total_games: 380, games_per_date: '10', tier: '1', official_source: 'https://www.cbf.com.br//', soccerway: 'Link to season 2025', dsg: 'Link to season 2025', start_date: '2025-03-29', end_date: '2025-12-20', confederation: 'CONMEBOL' },
  { country: 'Brazil', name: 'Campeonato Mineiro', total_games: 65, games_per_date: '-', tier: 'Fixtures and results', official_source: 'http://www.fmf.com.br/Competicoes/ProxJogos.aspx?d=1', soccerway: 'Link to season 2025', dsg: 'Link to season 2025', start_date: '2026-01-15', end_date: '2026-03-21', confederation: 'CONMEBOL' },
  { country: 'Brazil', name: 'Serie B', total_games: 380, games_per_date: '10', tier: 'Fixtures and results', official_source: 'https://www.cbf.com.br/futebol-brasileiro/tabelas/campeonato-brasileiro/serie-b/2025', soccerway: 'Season 2025', dsg: 'Season 2025', start_date: '2025-04-04', end_date: '2025-11-22', confederation: 'CONMEBOL' },
  { country: 'Brazil', name: 'Copa do Brasil', total_games: 122, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://www.cbf.com.br/futebol-brasileiro/tabelas/copa-do-brasil/masculino/2025', soccerway: 'Season 2025', dsg: 'Season 2025', start_date: '2025-02-18', end_date: '2025-12-21', confederation: 'CONMEBOL' },
  { country: 'Chile', name: 'Primera Division', total_games: 240, games_per_date: '8', tier: 'Fixtures and results', official_source: 'https://www.campeonatochileno.cl/ligas/liga-de-primera-itau/', soccerway: 'Season 2025', dsg: 'Season 2025', start_date: '2025-03-06', end_date: '2025-11-30', confederation: 'CONMEBOL' },
  { country: 'China', name: 'Chinese Super League', total_games: 240, games_per_date: '8', tier: 'Fixtures and results', official_source: 'https://www.csl-china.com/#/zcnews', soccerway: 'Season 2025', dsg: 'Season 2025', start_date: '2025-02-22', end_date: '2025-11-22', confederation: 'AFC' },
  { country: 'Colombia', name: 'Liga Aguila', total_games: 397, games_per_date: '9', tier: 'Fixtures and results', official_source: 'https://dimayor.com.co/', soccerway: 'Season 2025', dsg: 'Season 2025', start_date: '2025-01-24', end_date: '2025-12-14', confederation: 'CONMEBOL' },
  { country: 'Costa Rica', name: 'Campeonato', total_games: 98, games_per_date: '5', tier: 'Fixtures and results', official_source: 'https://www.unafut.com/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-07-27', end_date: '2025-12-21', confederation: 'CONCACAF' },
  { country: 'Croatia', name: 'Prva Liga', total_games: 180, games_per_date: '5', tier: 'Fixtures and results', official_source: 'https://hnl.hr/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-01', end_date: '2026-05-24', confederation: 'UEFA' },
  { country: 'Denmark', name: 'Superliga', total_games: 193, games_per_date: '6', tier: 'Fixtures and results', official_source: 'https://superliga.dk/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-07-18', end_date: '2026-05-31', confederation: 'UEFA' },
  { country: 'England', name: 'England Championship', total_games: 557, games_per_date: '12', tier: '1', official_source: 'https://www.efl.com/competitions/efl-championship/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-08', end_date: '2026-05-03', confederation: 'UEFA' },
  { country: 'England', name: 'England FA Cup', total_games: 700, games_per_date: '-', tier: '1', official_source: 'https://www.thefa.com/competitions/thefacup', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-11-01', end_date: '2026-05-31', confederation: 'UEFA' },
  { country: 'England', name: 'English Premier League', total_games: 380, games_per_date: '10', tier: '2', official_source: 'https://www.premierleague.com/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-15', end_date: '2026-05-24', confederation: 'UEFA' },
  { country: 'England', name: 'Football League Cup', total_games: 93, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://www.efl.com/competitions/carabao-cup', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-12', end_date: '2026-03-22', confederation: 'UEFA' },
  { country: 'England', name: 'League One', total_games: 557, games_per_date: '12', tier: '1', official_source: 'https://www.efl.com/competitions/efl-league-one', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-01', end_date: '2026-05-03', confederation: 'UEFA' },
  { country: 'England', name: 'League Two', total_games: 557, games_per_date: '12', tier: '1', official_source: 'https://www.efl.com/competitions/efl-league-two/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-02', end_date: '2026-05-24', confederation: 'UEFA' },
  { country: 'England', name: 'National League', total_games: 557, games_per_date: '12', tier: 'Fixtures and results', official_source: 'https://www.thenationalleague.org.uk/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-09', end_date: '2026-05-23', confederation: 'UEFA' },
  { country: 'Europe', name: 'European Championship', total_games: 51, games_per_date: '12', tier: '1', official_source: 'UEFA Euro 2028', soccerway: 'UK 2028', dsg: '', start_date: '2028-06-09', end_date: '2028-07-09', confederation: 'UEFA' },
  { country: 'Europe', name: 'UEFA Champions League', total_games: 189, games_per_date: '18', tier: '2', official_source: 'https://www.uefa.com/uefachampionsleague/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-07-08', end_date: '2026-05-30', confederation: 'UEFA' },
  { country: 'Europe', name: 'UEFA Euro Qualification', total_games: 239, games_per_date: '-', tier: 'Fixtures and results', official_source: '', soccerway: 'Link to current season', dsg: '', start_date: '2027-03-01', end_date: '2027-11-30', confederation: 'UEFA' },
  { country: 'Europe', name: 'UEFA Europa Conference', total_games: 153, games_per_date: '18', tier: 'Fixtures and results', official_source: 'https://www.uefa.com/uefaeuropaconferenceleague/', soccerway: 'Link to current season', dsg: 'Link to current season', start_date: '2025-07-10', end_date: '2026-05-27', confederation: 'UEFA' },
  { country: 'Europe', name: 'UEFA Europa League', total_games: 189, games_per_date: '18', tier: '1', official_source: 'https://www.uefa.com/uefaeuropaleague/', soccerway: 'Link to current season', dsg: 'Link to current season', start_date: '2025-07-10', end_date: '2026-05-20', confederation: 'UEFA' },
  { country: 'Europe', name: 'UEFA Nations League', total_games: 166, games_per_date: '12', tier: 'Fixtures and results', official_source: 'https://es.uefa.com/uefanationsleague/', soccerway: 'Link to current season', dsg: 'Link to current season', start_date: '2026-09-01', end_date: '2027-08-30', confederation: 'UEFA' },
  { country: 'Europe', name: "UEFA Women's EURO", total_games: 31, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://www.uefa.com/womenseuro/', soccerway: '2025', dsg: '2025', start_date: '2025-07-02', end_date: '2025-07-27', confederation: 'UEFA' },
  { country: 'France', name: 'France Ligue 1', total_games: 306, games_per_date: '9', tier: '1', official_source: 'https://www.ligue1.com/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-15', end_date: '2026-05-16', confederation: 'UEFA' },
  { country: 'France', name: 'Coupe de France', total_games: 63, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://epreuves.fff.fr/competition/engagement/420183-coupe-de-france/phase/1/1/accueil', soccerway: '', dsg: 'Season 2526', start_date: '2025-12-20', end_date: '2026-05-23', confederation: 'UEFA' },
  { country: 'Germany', name: 'Bundesliga', total_games: 306, games_per_date: '9', tier: '1', official_source: 'https://www.bundesliga.com/en/bundesliga', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-22', end_date: '2026-05-16', confederation: 'UEFA' },
  { country: 'Germany', name: '2. Bundesliga', total_games: 306, games_per_date: '9', tier: 'Fixtures and results', official_source: 'https://www.bundesliga.com/en/2bundesliga', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-01', end_date: '2026-05-17', confederation: 'UEFA' },
  { country: 'Germany', name: 'DFB-Pokal', total_games: 63, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://www.dfb.de/en/men/mens-dfb-pokal', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-15', end_date: '2026-05-23', confederation: 'UEFA' },
  { country: 'Greece', name: 'Greek Cup', total_games: 64, games_per_date: '8', tier: 'Fixtures and results', official_source: 'https://www.epo.gr/Home.aspx?a_id=256', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-18', end_date: '2026-04-25', confederation: 'UEFA' },
  { country: 'Guatemala', name: 'Liga Nacional', total_games: 146, games_per_date: '6', tier: 'Fixtures and results', official_source: 'https://ligagt.org/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-01-19', end_date: '2025-12-21', confederation: 'CONCACAF' },
  { country: 'India', name: 'Indian Super League', total_games: 117, games_per_date: '6', tier: 'Fixtures and results', official_source: 'https://www.indiansuperleague.com/', soccerway: 'Link to current season', dsg: 'Link to current season', start_date: '2025-10-01', end_date: '2026-04-30', confederation: 'AFC' },
  { country: 'International', name: 'FIFA Friendlies', total_games: 0, games_per_date: '', tier: '1', official_source: 'Link to FIFA website', soccerway: 'Link to current season', dsg: 'Link to current season', start_date: '2025-01-01', end_date: '2025-12-31', confederation: 'WORLD' },
  { country: 'International', name: 'Olympic Games (soccer)', total_games: 32, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://www.paris2024.org/en/sport/football/', soccerway: 'Link to current season', dsg: 'Link to current season', start_date: '2028-07-01', end_date: '2028-08-01', confederation: 'WORLD' },
  { country: 'Italy', name: 'Coppa Italia', total_games: 45, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://www.legaseriea.it/en/coppa-italia', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-09', end_date: '2026-05-17', confederation: 'UEFA' },
  { country: 'Italy', name: 'Serie A', total_games: 380, games_per_date: '10', tier: '1', official_source: 'https://www.legaseriea.it/en', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-23', end_date: '2026-05-24', confederation: 'UEFA' },
  { country: 'Italy', name: 'Serie B', total_games: 390, games_per_date: '10', tier: 'Fixtures and results', official_source: 'https://www.legab.it/seriebkt', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-22', end_date: '2026-05-10', confederation: 'UEFA' },
  { country: 'Japan', name: 'Japanese J League 2', total_games: 380, games_per_date: '10', tier: 'Fixtures and results', official_source: 'https://www.jleague.jp/en/', soccerway: 'Season 2025', dsg: 'Season 2025', start_date: '2025-02-15', end_date: '2025-11-29', confederation: 'AFC' },
  { country: 'Korea Republic', name: 'K League 1', total_games: 228, games_per_date: '6', tier: 'Fixtures and results', official_source: 'https://www.kleague.com/index.do', soccerway: 'Season 2025', dsg: 'Season 2025', start_date: '2025-02-15', end_date: '2025-11-30', confederation: 'AFC' },
  { country: 'Mexico', name: 'Liga MX', total_games: 306, games_per_date: '9', tier: '1', official_source: 'https://www.ligamx.net/', soccerway: 'Apertura 25/26', dsg: 'Apertura 25/26', start_date: '2025-07-11', end_date: '2025-12-28', confederation: 'CONCACAF' },
  { country: 'Netherlands', name: 'Eredivisie', total_games: 306, games_per_date: '9', tier: '1', official_source: 'https://eredivisie.eu/home/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-08', end_date: '2026-05-24', confederation: 'UEFA' },
  { country: 'Netherlands', name: 'KNVB Beker', total_games: 107, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://www.eurojackpotknvbbeker.nl/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-09-02', end_date: '2026-04-19', confederation: 'UEFA' },
  { country: 'North, Central America and Caribbean', name: 'Leagues Cup', total_games: 77, games_per_date: '15', tier: '1', official_source: 'https://www.leaguescup.com/', soccerway: 'TBD', dsg: 'Season 2025', start_date: '2026-07-01', end_date: '2026-08-31', confederation: 'CONCACAF' },
  { country: 'North, Central America and Caribbean', name: 'CONCACAF Gold Cup', total_games: 52, games_per_date: '12', tier: '1', official_source: 'https://www.concacaf.com/gold-cup/', soccerway: '2025', dsg: '2025', start_date: '2027-06-13', end_date: '2027-07-10', confederation: 'CONCACAF' },
  { country: 'North, Central America and Caribbean', name: 'CONCACAF Nations League', total_games: 96, games_per_date: '30', tier: 'Fixtures and results', official_source: 'https://www.concacaf.com/nations-league/', soccerway: 'Link to current season', dsg: 'Link to current season', start_date: '2026-09-01', end_date: '2027-03-31', confederation: 'CONCACAF' },
  { country: 'Norway', name: 'Eliteserien', total_games: 240, games_per_date: '8', tier: '1', official_source: 'https://www.eliteserien.no/', soccerway: 'Link to season 2025', dsg: 'Link to season 2025', start_date: '2025-03-29', end_date: '2025-11-30', confederation: 'UEFA' },
  { country: 'Peru', name: 'Primera Division', total_games: 303, games_per_date: '9', tier: 'Fixtures and results', official_source: 'https://liga1.pe/', soccerway: '2025', dsg: '2025', start_date: '2025-02-07', end_date: '2025-12-14', confederation: 'CONMEBOL' },
  { country: 'Portugal', name: 'Liga Portugal', total_games: 306, games_per_date: '9', tier: 'Fixtures and results', official_source: 'https://www.ligaportugal.pt/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-08', end_date: '2026-05-17', confederation: 'UEFA' },
  { country: 'Portugal', name: 'Taca de Portugal', total_games: 150, games_per_date: '-', tier: 'Fixtures and results', official_source: 'Official website', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-30', end_date: '2026-05-24', confederation: 'UEFA' },
  { country: 'Russia', name: 'Russian Premier League', total_games: 240, games_per_date: '', tier: 'Fixtures and results', official_source: 'https://premierliga.ru/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-07-18', end_date: '2026-05-30', confederation: 'UEFA' },
  { country: 'Saudi Arabia', name: 'Saudi King Cup', total_games: 15, games_per_date: '', tier: 'Fixtures and results', official_source: 'https://www.saff.com.sa/en/championship.php?id=198', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-09-21', end_date: '2026-05-30', confederation: 'AFC' },
  { country: 'Saudi Arabia', name: 'Saudi Professional League', total_games: 240, games_per_date: '', tier: 'Fixtures and results', official_source: 'https://spl.com.sa/en', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-28', end_date: '2026-05-21', confederation: 'AFC' },
  { country: 'Scotland', name: 'Premier League', total_games: 228, games_per_date: '6', tier: 'Fixtures and results', official_source: 'https://spfl.co.uk/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-02', end_date: '2026-05-17', confederation: 'UEFA' },
  { country: 'Scotland', name: 'Scottish Cup', total_games: 131, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://www.scottishfa.co.uk/scottish-cup/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-09', end_date: '2026-05-23', confederation: 'UEFA' },
  { country: 'Slovakia', name: 'Fortuna Liga', total_games: 192, games_per_date: '6', tier: 'Fixtures and results', official_source: 'https://www.nikeliga.sk/', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-07-26', end_date: '2026-05-23', confederation: 'UEFA' },
  { country: 'South America', name: 'Copa America', total_games: 32, games_per_date: '8', tier: '1', official_source: 'https://copaamerica.com/', soccerway: '2028', dsg: '', start_date: '2028-06-01', end_date: '2028-07-30', confederation: 'CONMEBOL' },
  { country: 'South America', name: 'Copa Libertadores', total_games: 155, games_per_date: '16', tier: 'Fixtures and results', official_source: 'https://conmebollibertadores.com/', soccerway: 'Link to season 2025', dsg: 'Link to season 2025', start_date: '2025-02-04', end_date: '2025-11-29', confederation: 'CONMEBOL' },
  { country: 'South America', name: 'Copa Sudamericana', total_games: 157, games_per_date: '', tier: 'Fixtures and results', official_source: 'https://conmebolsudamericana.com/', soccerway: 'Link to season 2025', dsg: 'Link to season 2025', start_date: '2025-03-03', end_date: '2025-11-22', confederation: 'CONMEBOL' },
  { country: 'South Korea', name: 'K-League', total_games: 228, games_per_date: '6', tier: 'Fixtures and results', official_source: 'https://www.kleague.com/index.do', soccerway: '2025', dsg: '2025', start_date: '2025-02-15', end_date: '2025-11-30', confederation: 'AFC' },
  { country: 'Spain', name: 'La Liga', total_games: 380, games_per_date: '10', tier: '1', official_source: 'https://www.laliga.com/en-GB', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-15', end_date: '2026-05-24', confederation: 'UEFA' },
  { country: 'Spain', name: 'Copa del Rey', total_games: 115, games_per_date: '-', tier: 'Fixtures and results', official_source: 'https://www.laliga.com/en-GB/other-competitions/copa-del-rey', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-09-27', end_date: '2026-04-25', confederation: 'UEFA' },
  { country: 'Spain', name: 'Segunda Division', total_games: 468, games_per_date: '11', tier: 'Fixtures and results', official_source: 'https://www.laliga.com/en-GB/laliga-hypermotion', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-15', end_date: '2026-05-30', confederation: 'UEFA' },
  { country: 'Turkey', name: 'Süper Lig.', total_games: 342, games_per_date: '', tier: 'Fixtures and results', official_source: 'https://www.tff.org/Default.aspx?pageID=80', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-08', end_date: '2026-05-17', confederation: 'UEFA' },
  { country: 'Turkey', name: 'Super Kupa', total_games: 3, games_per_date: '-', tier: 'Fixtures and results', official_source: '', soccerway: '', dsg: '', start_date: '2025-01-01', end_date: '2025-12-31', confederation: 'UEFA' },
  { country: 'Ukranian', name: 'Ukrainian Premier League', total_games: 240, games_per_date: '', tier: 'Fixtures and results', official_source: 'https://upl.ua/en', soccerway: 'Season 25/26', dsg: 'Season 25/26', start_date: '2025-08-01', end_date: '2026-05-31', confederation: 'UEFA' },
  { country: 'USA', name: 'Major League Soccer', total_games: 522, games_per_date: '', tier: '2', official_source: 'https://www.mlssoccer.com/', soccerway: 'Link to season 2025', dsg: 'Link to season 2025', start_date: '2025-02-22', end_date: '2025-12-07', confederation: 'CONCACAF' },
  { country: 'USA', name: 'NWSL', total_games: 182, games_per_date: '7', tier: 'Fixtures and results', official_source: 'https://www.nwslsoccer.com/', soccerway: '2025', dsg: '2025', start_date: '2025-03-14', end_date: '2025-11-02', confederation: 'CONCACAF' },
  { country: 'World', name: "FIFA Women's World Cup", total_games: 64, games_per_date: '', tier: '2', official_source: 'https://www.fifa.com/fifaplus/en/home', soccerway: '2027', dsg: '', start_date: '2027-06-24', end_date: '2027-07-25', confederation: 'WORLD' },
  { country: 'World', name: 'FIFA World Cup', total_games: 104, games_per_date: '24', tier: '2', official_source: 'https://www.fifa.com/fifaplus/en/home', soccerway: '2026', dsg: '', start_date: '2026-06-11', end_date: '2026-07-19', confederation: 'WORLD' },
  { country: 'World', name: 'FIFA Club World Cup', total_games: 63, games_per_date: '16', tier: '2', official_source: 'https://www.fifa.com/en/tournaments/mens/club-world-cup/usa-2025', soccerway: '2025', dsg: '2025', start_date: '2029-06-01', end_date: '2029-07-01', confederation: 'WORLD' },
  { country: 'World', name: 'WC Qualification', total_games: 0, games_per_date: '', tier: 'Fixtures and results', official_source: 'Link to current qualification', soccerway: '-', dsg: '-', start_date: '2025-01-01', end_date: '2025-12-31', confederation: 'WORLD' },
];

export async function importAllCompetitions() {
  console.log('🔄 Starting import of', competitions.length, 'competitions...');

  console.log('🗑️ Clearing existing competitions...');
  const { error: deleteError } = await supabase
    .from('competitions')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');

  if (deleteError) {
    console.error('Error clearing competitions:', deleteError);
    throw deleteError;
  }

  console.log('✅ Existing competitions cleared');
  console.log('📥 Inserting new competitions...');

  const { data, error } = await supabase
    .from('competitions')
    .insert(competitions)
    .select();

  if (error) {
    console.error('❌ Error inserting competitions:', error);
    throw error;
  }

  console.log('✅ Successfully imported', data?.length, 'competitions');
  return data;
}
