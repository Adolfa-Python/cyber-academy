export const profiles = [
 {id:'student',label:'Aluno',short:'aluno',title:'Sou aluno',description:'Praticar, aprender e explorar.',icon:'student'},
 {id:'teacher',label:'Professor',short:'professor',title:'Sou professor',description:'Turmas e acompanhamento.',icon:'teacher'},
 {id:'technologist',label:'Conta de estudos',short:'tecnólogo',title:'Tecnólogo em Segurança da Informação',description:'Explorar infraestrutura, operações e gestão da segurança.',icon:'shield'},
];
export const profileFor = role => profiles.find(profile=>profile.id===role) || profiles[0];
