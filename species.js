// In the same order as the illustration sheets. Never index player data by this order.
const fieldCast=["H", "O", "H2O", "Li", "Na", "Cl", "K", "Fe", "H2", "O2", "NaCl", "Au", "He", "C", "N", "F", "Ne", "Mg", "Al", "Si", "P", "S", "Ca", "Cu", "Zn", "CO2", "NH3", "CH4", "Fe2O3", "NaOH", "C2H4", "C2H5OH", "DME", "MgO", "SiO2", "H2S", "SO2", "CaO", "KCl", "CuO", "N2", "Cl2", "CuCl2", "CO", "CH3OH", "F2", "LiF", "Al2O3", "ZnO", "PH3", "HF", "ZnCl2", "H2CO3", "SO3", "H2SO4", "NO", "NO2", "H2O2", "O3", "HCl", "Ag", "Pt"]
const fieldIds=new Set(fieldCast),guardians=new Set(BOSS.flat())
