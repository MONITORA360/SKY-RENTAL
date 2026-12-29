// DATOS DE EJEMPLO: reemplazar por la información confirmada del cliente
const WHATSAPP="56900000000"; // NÚMERO DEMO PENDIENTE
const EQUIPOS=[
["t1","tijera","Interior","Marca Demo A","EJ-T08","8 m","230 kg","Eléctrica",7],
["t2","tijera","Exterior","Marca Demo B","EJ-T12","12 m","450 kg","Diésel",8],
["a1","articulada","Interior","Marca Demo A","EJ-A14","14 m","230 kg","Eléctrica",9],
["a2","articulada","Exterior","Marca Demo C","EJ-A18","18 m","250 kg","Diésel",10],
["x1","telescopica","Exterior","Marca Demo B","EJ-X22","22 m","250 kg","Diésel",11],
["x2","telescopica","Exterior","Marca Demo C","EJ-X26","26 m","300 kg","Diésel",12]
].map(([id,cat,op,marca,modelo,altura,carga,energia,f])=>({id,cat,op,marca,modelo,altura,carga,energia,foto:`foto${String(f).padStart(2,"0")}.jpg`}));
