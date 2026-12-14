/* 100% Synthetic / Illustrative Dataset for portfolio demonstration only — zero real organizational, schedule, or personal data. */
window.KSA = 'M306.3,650.1 L301.6,633.0 L290.6,621.0 L287.8,605.0 L268.9,590.7 L249.4,557.1 L239.1,524.5 L213.8,497.0 L197.5,490.4 L173.3,452.3 L169.0,424.5 L170.6,400.8 L149.6,356.5 L132.5,340.9 L112.7,332.6 L100.7,309.7 L102.7,300.6 L92.6,279.9 L81.9,271.0 L67.6,241.2 L45.3,208.9 L26.7,181.5 L8.5,181.7 L14.2,159.7 L15.8,145.7 L20.3,129.7 L61.0,136.1 L76.8,123.8 L85.6,109.4 L113.5,103.8 L119.5,90.5 L131.6,83.7 L95.1,43.7 L168.4,23.6 L175.3,17.6 L219.4,28.4 L273.8,56.4 L376.9,136.8 L444.9,140.0 L477.5,143.9 L486.6,163.0 L512.4,161.9 L526.7,196.4 L544.7,205.6 L551.0,219.6 L575.9,236.4 L578.1,252.9 L574.5,266.2 L579.1,279.7 L589.6,290.9 L594.5,304.0 L600.0,313.8 L611.0,321.7 L621.1,318.9 L628.1,334.2 L629.5,343.4 L643.5,384.0 L753.4,404.1 L760.8,395.7 L777.5,424.0 L753.1,504.0 L643.5,544.0 L538.0,559.3 L503.9,577.3 L477.7,619.3 L460.7,626.0 L451.5,612.7 L437.5,614.7 L402.2,610.7 L395.5,606.7 L353.3,607.6 L343.4,611.2 L328.3,600.8 L318.6,620.5 L322.4,637.3 L306.3,650.1Z';
window.DEP = [
  ['Riyadh','Riyadh',88,28],['Eastern','Eastern Province',72,24],['Makkah','Makkah',68,22],['Jeddah','Jeddah',64,20],
  ['Qassim','Qassim',54,18],['Asir','Asir',50,16],['Madinah','Madinah',48,16],['Al-Ahsa','Al-Ahsa',42,14],
  ['Jazan','Jazan',38,12],['Taif','Taif',36,12],['Tabuk','Tabuk',32,10],['Hail','Hail',28,10],
  ['Al-Jouf','Al-Jouf',24,8],['Najran','Najran',22,8],['Al-Baha','Al-Baha',20,8],['Northern Borders','Northern Borders',18,6]
];
window.DEPTS = [
    ['Riyadh', 'Riyadh', 46.72, 24.71], ['Makkah', 'Makkah', 39.83, 21.42], ['Jeddah', 'Jeddah', 39.17, 21.54], ['Madinah', 'Madinah', 39.61, 24.47],
    ['Qassim', 'Qassim', 43.97, 26.33], ['Eastern', 'Eastern', 50.10, 26.43], ['Al-Ahsa', 'Al-Ahsa', 49.59, 25.38], ['Asir', 'Asir', 42.50, 18.22],
    ['Tabuk', 'Tabuk', 36.57, 28.38], ['Hail', 'Hail', 41.69, 27.52], ['Northern Borders', 'Northern Borders', 41.04, 30.98], ['Jazan', 'Jazan', 42.55, 16.89],
    ['Najran', 'Najran', 44.13, 17.49], ['Al-Baha', 'Al-Baha', 41.47, 20.01], ['Al-Jouf', 'Al-Jouf', 40.21, 29.97], ['Taif', 'Taif', 40.41, 21.27]
  ];
window.WEEKS = [6, 8, 12, 14, 10, 24, 26, 8, 6, 4, 12, 10, 8, 4];
window.ROUTES = [
  ['Riyadh','Al-Kharj',5],['Riyadh','Qassim',6],['Riyadh','Dammam',6],['Riyadh','Hail',4],
  ['Dammam','Jubail',5],['Dammam','Al-Ahsa',5],['Jeddah','Makkah',6],['Jeddah','Taif',4],
  ['Jeddah','Madinah',5],['Madinah','Yanbu',4],['Madinah','Tabuk',3],['Makkah','Taif',4],
  ['Abha','Bisha',4],['Abha','Jazan',5],['Abha','Najran',3],['Abha','Al-Baha',3],
  ['Tabuk','Sakaka',3],['Sakaka','Arar',4],['Hail','Qassim',4],['Al-Ahsa','Riyadh',4],
  ['Jazan','Najran',3],['Taif','Al-Baha',3]
];
window.CITY = {
  'Riyadh':[46.72,24.71],'Al-Kharj':[47.31,24.15],'Qassim':[43.97,26.33],'Dammam':[50.10,26.43],
  'Jubail':[49.66,27.01],'Al-Ahsa':[49.59,25.38],'Jeddah':[39.17,21.54],'Makkah':[39.83,21.42],
  'Taif':[40.41,21.27],'Madinah':[39.61,24.47],'Yanbu':[38.06,24.09],'Tabuk':[36.57,28.38],
  'Hail':[41.69,27.52],'Abha':[42.50,18.22],'Bisha':[42.60,20.00],'Jazan':[42.55,16.89],
  'Najran':[44.13,17.49],'Al-Baha':[41.47,20.01],'Sakaka':[40.20,29.97],'Arar':[41.04,30.98]
};
window.ROLES = [
  ['Regional Lead','Regional Lead'], ['Operations Desk','Operations Desk'], ['Program Lead','Program Lead'],
  ['Quality & Audit','Quality & Audit'], ['Data & Reporting','Data & Reporting'],
  ['Field Coordination','Field Coordination'], ['HR & Enablement','HR & Enablement']
];
window.P = function (lon, lat) { return [(lon - 34.4) * 0.914 * 40, (32.6 - lat) * 40]; };
