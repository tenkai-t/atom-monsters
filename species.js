// In the same order as the illustration sheets. Never index player data by this order.
const fieldCast=["H", "O", "H2O", "Li", "Na", "Cl", "K", "Fe", "H2", "O2", "NaCl", "Au", "He", "C", "N", "F", "Ne", "Mg", "Al", "Si", "P", "S", "Ca", "Cu", "Zn", "CO2", "NH3", "CH4", "Fe2O3", "NaOH", "C2H4", "C2H5OH", "DME", "MgO", "SiO2", "H2S", "SO2", "CaO", "KCl", "CuO", "N2", "Cl2", "CuCl2", "CO", "CH3OH", "F2", "LiF", "Al2O3", "ZnO", "PH3", "HF", "ZnCl2", "H2CO3", "SO3", "H2SO4", "NO", "NO2", "H2O2", "O3", "HCl", "Ag", "Pt"]
fieldCast.push(...["Be", "B", "Ar", "Sc", "Ti", "V", "Cr", "Mn", "Co", "Ni", "Ga", "Ge", "As", "Se", "Br", "Kr", "Rb", "Sr", "Y", "Zr", "Nb", "Mo", "Tc", "Ru", "Rh", "Pd", "Cd", "In", "Sn", "Sb", "Te", "I", "Xe", "Cs", "Ba", "La", "Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu", "Hf", "Ta", "W", "Re", "Os", "Ir", "Hg", "Tl", "Pb", "Bi", "Po", "At", "Rn", "Fr", "Ra", "Ac", "Th", "Pa", "U", "Np", "Pu", "Am", "Cm", "Bk", "Cf", "Es", "Fm", "Md", "No", "Lr", "Rf", "Db", "Sg", "Bh", "Hs", "Mt", "Ds", "Rg", "Cn", "Nh", "Fl", "Mc", "Lv", "Ts", "Og", "LiCl", "MgCl2", "CaCl2", "AlCl3", "FeCl2", "FeCl3", "AgCl", "NaF", "KF", "MgF2", "CaF2", "ZnF2", "CuF2", "AlF3", "FeF2", "FeF3", "AgF", "Li2O", "Na2O", "K2O", "Cu2O", "FeO", "Ag2O", "Li2S", "Na2S", "K2S", "MgS", "CaS", "ZnS", "CuS", "Cu2S", "Al2S3", "FeS", "Ag2S", "Li2CO3", "Na2CO3", "K2CO3", "MgCO3", "CaCO3", "ZnCO3", "FeCO3", "Ag2CO3", "Li2SO4", "Na2SO4", "K2SO4", "MgSO4", "CaSO4", "ZnSO4", "CuSO4", "FeSO4", "Ag2SO4"])
const fieldIds=new Set(fieldCast),guardians=new Set(BOSS.flat())
const newShapes=new Set(fieldCast.slice(62))
let specimenBook,fetchShapes
function prepareShapes(ids){
 if(specimenBook||!ids.some(id=>newShapes.has(id)))return null
 return fetchShapes||=(import('./living.js?v=460').then(m=>{specimenBook=m}).catch(e=>{fetchShapes=null;throw e}))
}
