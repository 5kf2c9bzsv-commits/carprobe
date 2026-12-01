/* ===== CarScope fault codes (OBD-II). STARTER NOTES, to be reviewed by a mechanic before launch =====
   Each code: t (title), m (what it means, plain words), u ('stop' | 'soon' | 'ok'), sym (related symptom ids),
   causes (most likely and easiest first, built with c() from data.js).
   Generic codes (second character 0, or P2/P3/U0 ranges) mean the same on every car.
   Maker codes (P1xxx, B1xxx, C1xxx, U1xxx) differ by make, so they get a general explanation only.
*/
const CC = {
  vacuum: c('Vacuum or intake air leak', 'With the engine idling, listen for hissing around the hoses and the intake. Spray a little soapy water on the joints: bubbles or a change in idle shows the leak.', ['vacuum hose', 'intake manifold gasket', 'PCV valve', 'intake boot (MAF to throttle hose)'], 'Easy', '$'),
  maf: c('Dirty or failing mass air flow (MAF) sensor', 'Clean the sensor with MAF cleaner spray only, never touch the wire. If the code returns, unplug it with the engine idling: no change in how it runs points to a dead sensor.', ['mass air flow sensor', 'MAF sensor cleaner'], 'Easy', '$$'),
  airFilter: c('Blocked air filter or loose intake ducting', 'Take out the air filter and hold it up to a light. Check every clamp between the filter box and the engine.', ['engine air filter', 'intake hose clamp'], 'Easy', '$'),
  fuelPress: c('Weak fuel pump or clogged fuel filter', 'Switch the ignition on without starting: you should hear the pump buzz for about two seconds. A fuel pressure gauge on the rail confirms low pressure.', ['fuel pump', 'fuel filter', 'fuel pressure regulator'], 'Medium', '$$'),
  injector: c('Dirty or leaking fuel injector', 'A garage can balance-test the injectors. A strong fuel smell or a misfire that stays on one cylinder after swapping coils points to the injector.', ['fuel injector', 'injector seal kit', 'fuel injector cleaner'], 'Medium', '$$'),
  plugs: c('Worn spark plugs', 'Check when the plugs were last changed. Remove one: a worn, rounded centre electrode or a wide gap means they are due.', ['spark plugs'], 'Easy', '$'),
  coil: c('Failing ignition coil', 'Swap the coil from the misfiring cylinder with the one next to it and clear the code. If the misfire moves with the coil, replace the coil.', ['ignition coil', 'spark plugs'], 'Easy', '$'),
  o2: c('Worn oxygen (O2) sensor', 'Sensors over about 150,000 km often get slow. A live-data scan shows the front sensor should switch quickly between about 0.1 and 0.9 volts.', ['oxygen sensor (upstream)', 'oxygen sensor (downstream)'], 'Easy', '$$'),
  exhLeak: c('Exhaust leak before the sensor', 'With a cold engine, listen for ticking or puffing at the manifold and joints. Soot marks around a gasket show the leak.', ['exhaust manifold gasket', 'exhaust flex pipe'], 'Medium', '$'),
  cat: c('Worn catalytic converter', 'Fix any misfire or oil burning first, they kill catalysts. A garage compares the front and rear O2 sensor signals: if they look the same, the catalyst is worn.', ['catalytic converter'], 'Pro', '$$$'),
  thermostat: c('Thermostat stuck open', 'After 10 minutes of driving, the top radiator hose should be too hot to hold. If it stays warm, or the gauge sits low, the thermostat is stuck open.', ['thermostat', 'thermostat housing gasket'], 'Medium', '$'),
  ectSensor: c('Coolant temperature sensor or its plug', 'Check the plug for green corrosion. A scan of live data should show the coolant temperature rising smoothly to about 90 °C.', ['coolant temperature sensor'], 'Easy', '$'),
  coolantLow: c('Low coolant', 'With the engine cold, check the coolant level in the reservoir. Look for wet, crusty marks around hoses, the radiator and the water pump.', ['coolant (to the maker spec)', 'radiator hose', 'water pump'], 'Easy', '$'),
  crank: c('Crankshaft position sensor', 'A failing sensor often cuts out when hot and restarts after cooling down. Check the plug and wiring near the bell housing or the front pulley.', ['crankshaft position sensor'], 'Medium', '$'),
  cam: c('Camshaft position sensor', 'Check the plug on the sensor at the top or front of the engine for oil inside it, a sign of a leaking seal.', ['camshaft position sensor'], 'Easy', '$'),
  vvtSol: c('Variable valve timing (VVT) solenoid or dirty oil', 'Check the oil level and condition first: low or old oil is the most common cause. The solenoid has a small screen that can clog.', ['VVT solenoid (oil control valve)', 'engine oil and filter'], 'Easy', '$'),
  timing: c('Stretched timing chain or jumped belt', 'A rattle for a few seconds on cold start is the classic sign of a stretched chain. A garage can check cam and crank alignment.', ['timing chain kit', 'timing belt kit'], 'Pro', '$$$'),
  wiring: c('Damaged wiring or a corroded plug', 'Follow the wiring from the part named in the code. Look for chafed, melted or chewed wires and green corrosion in the plug.', ['wiring harness repair kit', 'electrical connector'], 'Medium', '$'),
  battery: c('Weak battery or charging problem', 'With the engine off the battery should read about 12.6 V, and 13.8 to 14.7 V with it running. Lower means a weak battery or alternator.', ['car battery', 'alternator', 'battery terminals'], 'Easy', '$$'),
  ground: c('Poor engine or battery earth (ground) strap', 'Check the earth straps between the battery, the body and the engine for corrosion or loose bolts.', ['engine ground strap', 'battery cable'], 'Easy', '$'),
  egr: c('Clogged or stuck EGR valve', 'Carbon build-up is the usual cause, especially on diesels and short-trip cars. The valve can often be removed and cleaned.', ['EGR valve', 'EGR valve gasket'], 'Medium', '$$'),
  egrCooler: c('Blocked EGR cooler or passages', 'If a new or cleaned EGR valve did not fix it, the cooler or the intake passages are likely blocked with soot.', ['EGR cooler', 'EGR pipe gasket'], 'Pro', '$$'),
  dpf: c('Full diesel particulate filter (DPF)', 'Short trips stop the filter from burning off soot. Drive at a steady 2,500 rpm for 20 minutes on a highway. If the light stays on, a garage can force a regeneration.', ['DPF cleaning', 'diesel particulate filter'], 'Pro', '$$$'),
  dpfSensor: c('DPF pressure sensor or its hoses', 'Check the two small rubber hoses from the sensor to the exhaust for cracks or soot blockage. They are cheap and fail often.', ['DPF differential pressure sensor', 'DPF sensor hose'], 'Easy', '$'),
  boostLeak: c('Split boost hose or loose intercooler pipe', 'With the engine off, check the hoses between the turbo, the intercooler and the engine for oil, splits and loose clips. A whoosh under acceleration is a giveaway.', ['intercooler hose', 'boost hose clamp', 'intercooler'], 'Easy', '$'),
  turboAct: c('Sticking turbo actuator or vanes', 'Watch the actuator arm on the turbo while a helper starts the engine: it should move smoothly. Sooty vanes stick on short-trip diesels.', ['turbo actuator', 'turbo boost control solenoid', 'turbocharger'], 'Pro', '$$$'),
  mapSensor: c('Boost or MAP sensor', 'Clean the sensor on the intake with electrical contact cleaner and check its plug.', ['MAP sensor', 'boost pressure sensor'], 'Easy', '$'),
  atf: c('Low or old gearbox fluid', 'Check the fluid level the way your car\'s manual says (many need the engine running and warm). Dark, burnt-smelling fluid is overdue.', ['automatic transmission fluid (to the maker spec)', 'transmission filter'], 'Medium', '$'),
  transSol: c('Gearbox solenoid or valve body', 'A garage scan of the gearbox module shows which solenoid. Many are replaced from the oil pan without removing the gearbox.', ['transmission solenoid', 'transmission valve body'], 'Pro', '$$'),
  tcm: c('Gearbox control module or its software', 'Ask a dealer whether there is a software update for your gearbox, they often fix harsh shifting codes.', ['TCM software update', 'transmission control module'], 'Pro', '$$'),
  fuelCap: c('Loose, worn or wrong fuel cap', 'Take the cap off, check the rubber seal for cracks, and refit it until it clicks. The light can take a few days of driving to go out.', ['fuel cap'], 'Easy', '$'),
  purge: c('Stuck EVAP purge valve', 'A purge valve stuck open often makes the car hard to start right after filling up. With the engine off, blow through it: it should not let air pass.', ['EVAP purge valve (canister purge solenoid)'], 'Easy', '$'),
  vent: c('EVAP vent valve or charcoal canister', 'These sit near the fuel tank and get clogged with dirt. Check for a cracked canister or a stuck vent valve.', ['EVAP vent valve', 'charcoal canister'], 'Medium', '$$'),
  evapHose: c('Cracked EVAP hose or filler neck', 'A garage smoke test finds small leaks quickly. Look at the rubber hoses near the tank and the filler neck for cracks or rust.', ['EVAP hose', 'fuel filler neck'], 'Medium', '$'),
  throttle: c('Dirty or failing electronic throttle body', 'Remove the intake hose and look inside: black carbon around the flap causes sticking. Clean with throttle body cleaner, then let the idle relearn.', ['throttle body', 'throttle body cleaner'], 'Easy', '$$'),
  pedal: c('Accelerator pedal position sensor', 'This sensor is part of the pedal. If cleaning the plug does not help, the pedal assembly is replaced.', ['accelerator pedal position sensor'], 'Easy', '$$'),
  knock: c('Knock sensor or its wiring', 'The sensor sits on the engine block, often under the intake. The wiring to it often breaks or corrodes.', ['knock sensor'], 'Medium', '$'),
  fuelQuality: c('Poor fuel or the wrong octane', 'Use the octane the fuel cap or manual asks for. If it started right after filling up, try a tank from a different station.', ['fuel system cleaner'], 'Easy', '$'),
  wheelSpeed: c('Wheel speed sensor or its tone ring', 'Look at the sensor behind the wheel for damage and dirt. A rusty, cracked tone ring on the driveshaft or hub also causes this.', ['ABS wheel speed sensor', 'ABS tone ring', 'wheel bearing hub'], 'Easy', '$'),
  oilLevel: c('Low or wrong engine oil', 'Check the dipstick on level ground with the engine off for 5 minutes. Use the grade on the oil cap or in the manual.', ['engine oil and filter'], 'Easy', '$'),
  oilSensor: c('Oil pressure sensor or switch', 'A leaking sensor leaves oil around it. A garage confirms real pressure with a mechanical gauge before blaming the sensor.', ['oil pressure sensor'], 'Easy', '$'),
  oilPump: c('Worn oil pump or blocked pickup', 'Only after a mechanical gauge confirms low pressure. Sludge from missed oil changes can block the pickup screen.', ['oil pump', 'oil pickup tube'], 'Pro', '$$$'),
  glow: c('Burnt-out glow plug', 'A garage measures each plug\'s resistance. Hard cold starts and white smoke for the first minute are typical.', ['glow plugs', 'glow plug relay'], 'Medium', '$'),
  can: c('Network wiring or a weak battery', 'Charge or test the battery first: low voltage causes many network codes at once. Then check for water in plugs and recent accident or aftermarket wiring.', ['car battery', 'wiring harness repair kit'], 'Medium', '$'),
  module: c('Failing control module', 'Only after the battery, fuses and wiring check out. A specialist can often repair a module for less than a new one.', ['engine control module (ECU)', 'module repair service'], 'Pro', '$$$'),
  fuse: c('Blown fuse or failed relay', 'Check the fuses and relays for the part named in the code, using the chart in the fuse box lid.', ['fuse', 'relay'], 'Easy', '$'),
  fan: c('Radiator fan, its relay or resistor', 'With the engine hot or the AC on, the fan should run. Swap the fan relay with an identical one in the box to test it.', ['radiator fan', 'radiator fan relay', 'fan resistor'], 'Easy', '$$')
};

const CODES = {};
function code(id, t, m, u, sym, causes){ CODES[id] = { id, t, m, u, sym, causes: causes.map(x => typeof x === 'string' ? CC[x] : x) }; }

/* --- valve timing --- */
code('P0010', 'Intake camshaft timing actuator circuit, bank 1', 'The engine computer cannot control the variable valve timing on the intake camshaft.', 'soon', ['l_cel', 'd_power'], ['wiring', 'vvtSol', 'oilLevel']);
code('P0011', 'Intake camshaft timing over-advanced, bank 1', 'The intake camshaft is not where the computer asked it to be. Usually an oil or timing problem.', 'soon', ['l_cel', 'd_vib_idle', 'd_power', 'n_cold_rattle'], ['oilLevel', 'vvtSol', 'timing']);
code('P0012', 'Intake camshaft timing over-retarded, bank 1', 'The intake camshaft timing is later than the computer asked for.', 'soon', ['l_cel', 'd_power', 'n_cold_rattle'], ['oilLevel', 'vvtSol', 'timing']);
code('P0014', 'Exhaust camshaft timing over-advanced, bank 1', 'The exhaust camshaft timing is out of range.', 'soon', ['l_cel', 'd_power'], ['oilLevel', 'vvtSol', 'timing']);
code('P0016', 'Crankshaft and camshaft position do not match, bank 1', 'The computer sees the camshaft and crankshaft out of step. Often a stretched timing chain.', 'soon', ['l_cel', 'n_cold_rattle', 'd_power', 'st_crank'], ['timing', 'cam', 'crank', 'oilLevel']);
code('P0017', 'Crankshaft and exhaust camshaft position do not match, bank 1', 'The exhaust camshaft and crankshaft are out of step.', 'soon', ['l_cel', 'n_cold_rattle'], ['timing', 'cam', 'vvtSol']);
code('P0018', 'Crankshaft and camshaft position do not match, bank 2', 'The camshaft and crankshaft on the second cylinder bank are out of step.', 'soon', ['l_cel', 'n_cold_rattle'], ['timing', 'cam', 'vvtSol']);
code('P0021', 'Intake camshaft timing over-advanced, bank 2', 'The intake camshaft on the second cylinder bank is not where the computer asked.', 'soon', ['l_cel', 'd_vib_idle'], ['oilLevel', 'vvtSol', 'timing']);

/* --- fuel and air --- */
code('P0087', 'Fuel rail pressure too low', 'The engine is not getting enough fuel pressure. Expect hesitation, loss of power or stalling.', 'soon', ['d_power', 'st_crank', 'd_misfire'], ['fuelPress', c('Fuel rail pressure sensor', 'Compare the sensor reading with a mechanical gauge at the rail.', ['fuel rail pressure sensor'], 'Medium', '$$'), c('High pressure fuel pump (direct injection and diesel)', 'On direct injection and diesel engines, a worn high-pressure pump on the engine causes this.', ['high pressure fuel pump'], 'Pro', '$$$')]);
code('P0088', 'Fuel rail pressure too high', 'Fuel pressure is above what the engine asked for.', 'soon', ['d_power', 'sm_fuel'], [c('Fuel pressure regulator or control valve', 'A stuck regulator keeps the pressure high.', ['fuel pressure regulator', 'fuel pressure control valve'], 'Medium', '$$'), c('Fuel rail pressure sensor', 'A faulty sensor can report high pressure that is not real.', ['fuel rail pressure sensor'], 'Medium', '$$')]);
code('P0093', 'Large fuel leak detected', 'The computer sees fuel pressure dropping fast, which can mean a real leak. Fuel leaks can catch fire.', 'stop', ['sm_fuel', 'd_power'], [c('Leaking fuel line or injector pipe', 'Look and smell for fuel around the engine and under the car. Do not start it if you see fuel dripping.', ['fuel line', 'injector pipe', 'injector seal kit'], 'Pro', '$$'), c('Fuel pressure regulator or high pressure pump', 'If there is no visible leak, a garage checks the pressure control parts.', ['fuel pressure regulator', 'high pressure fuel pump'], 'Pro', '$$$')]);
code('P0100', 'Mass air flow sensor circuit', 'The computer gets no usable signal from the air flow sensor.', 'soon', ['d_power', 'l_cel'], ['wiring', 'maf']);
code('P0101', 'Mass air flow sensor range or performance', 'The air flow reading does not match what the engine should be taking in. Very often a dirty sensor or an air leak.', 'soon', ['d_power', 'l_cel', 'd_misfire'], ['maf', 'vacuum', 'airFilter']);
code('P0102', 'Mass air flow sensor signal low', 'The air flow sensor is reading too little air.', 'soon', ['d_power', 'l_cel'], ['maf', 'airFilter', 'wiring']);
code('P0103', 'Mass air flow sensor signal high', 'The air flow sensor is reading too much air.', 'soon', ['d_power', 'l_cel'], ['maf', 'wiring']);
code('P0106', 'MAP sensor range or performance', 'The intake pressure reading does not make sense for the engine speed.', 'soon', ['d_power', 'd_vib_idle'], ['mapSensor', 'vacuum']);
code('P0107', 'MAP sensor signal low', 'The intake pressure sensor signal is too low, often a wiring problem.', 'soon', ['d_power'], ['mapSensor', 'wiring']);
code('P0108', 'MAP sensor signal high', 'The intake pressure sensor signal is too high.', 'soon', ['d_power'], ['mapSensor', 'vacuum', 'wiring']);
code('P0112', 'Intake air temperature sensor signal low', 'The air temperature sensor is reading too hot, usually a wiring short.', 'ok', ['l_cel'], ['wiring', c('Intake air temperature sensor', 'Often built into the MAF sensor or the intake hose.', ['intake air temperature sensor'], 'Easy', '$')]);
code('P0113', 'Intake air temperature sensor signal high', 'The air temperature sensor is reading too cold, often an unplugged sensor or a broken wire.', 'ok', ['l_cel'], ['wiring', c('Intake air temperature sensor', 'Often built into the MAF sensor or the intake hose.', ['intake air temperature sensor'], 'Easy', '$'), 'airFilter']);
code('P0115', 'Coolant temperature sensor circuit', 'The computer cannot read the engine temperature properly.', 'soon', ['l_temp', 'st_crank'], ['ectSensor', 'wiring']);
code('P0116', 'Coolant temperature sensor range or performance', 'The engine temperature reading does not change the way it should.', 'soon', ['l_temp'], ['ectSensor', 'thermostat', 'coolantLow']);
code('P0117', 'Coolant temperature sensor signal low', 'The temperature sensor is reading very hot, usually a sensor or wiring fault. Check the gauge to be sure the engine is not really overheating.', 'soon', ['l_temp', 'e_fan'], ['ectSensor', 'wiring', 'coolantLow']);
code('P0118', 'Coolant temperature sensor signal high', 'The temperature sensor is reading very cold, usually an unplugged sensor or broken wire. The fans may run all the time.', 'soon', ['l_temp', 'st_crank'], ['ectSensor', 'wiring']);
code('P0121', 'Throttle position sensor range or performance', 'The throttle position reading does not match the other sensors.', 'soon', ['d_power', 'd_vib_idle'], ['throttle', 'wiring']);
code('P0122', 'Throttle position sensor signal low', 'The throttle position signal is too low.', 'soon', ['d_power'], ['throttle', 'wiring']);
code('P0123', 'Throttle position sensor signal high', 'The throttle position signal is too high.', 'soon', ['d_power'], ['throttle', 'wiring']);
code('P0128', 'Engine takes too long to warm up (thermostat)', 'The engine stays below its normal temperature. Almost always a thermostat stuck open. Fuel use goes up and the heater blows weak.', 'ok', ['e_heater', 'l_temp'], ['thermostat', 'ectSensor', 'coolantLow']);
code('P0171', 'Engine running lean, bank 1', 'There is too much air for the fuel going in. Most often an air leak or a dirty air flow sensor.', 'soon', ['d_vib_idle', 'd_power', 'd_misfire', 'l_cel'], ['vacuum', 'maf', 'fuelPress', 'injector', 'exhLeak']);
code('P0172', 'Engine running rich, bank 1', 'There is too much fuel for the air going in. Fuel use goes up and the exhaust may smell of fuel.', 'soon', ['sm_fuel', 's_black', 'd_vib_idle', 'l_cel'], ['maf', 'injector', c('Fuel pressure regulator', 'A leaking regulator pushes extra fuel. Pull its vacuum hose: fuel in the hose means it has failed.', ['fuel pressure regulator'], 'Medium', '$$'), 'o2', 'airFilter']);
code('P0174', 'Engine running lean, bank 2', 'There is too much air for the fuel on the second cylinder bank. With P0171 too, look for a leak or problem shared by both sides.', 'soon', ['d_vib_idle', 'd_power', 'l_cel'], ['vacuum', 'maf', 'fuelPress', 'injector']);
code('P0175', 'Engine running rich, bank 2', 'There is too much fuel on the second cylinder bank.', 'soon', ['sm_fuel', 's_black', 'l_cel'], ['maf', 'injector', 'o2']);
code('P0191', 'Fuel rail pressure sensor range or performance', 'The fuel pressure reading does not match what the engine expects.', 'soon', ['d_power', 'st_crank'], [c('Fuel rail pressure sensor', 'Check the plug, then compare with a mechanical gauge.', ['fuel rail pressure sensor'], 'Medium', '$$'), 'fuelPress', 'wiring']);
code('P0193', 'Fuel rail pressure sensor signal high', 'The fuel pressure sensor signal is too high, often wiring.', 'soon', ['d_power'], ['wiring', c('Fuel rail pressure sensor', 'Replace if the wiring and plug are fine.', ['fuel rail pressure sensor'], 'Medium', '$$')]);
code('P0218', 'Gearbox fluid overheating', 'The automatic gearbox is running too hot. Stop and let it cool, then check the fluid. Driving on can destroy the gearbox.', 'stop', ['l_trans', 'd_shift'], ['atf', c('Blocked gearbox cooler or lines', 'Check the cooler lines for kinks and the radiator for blocked fins.', ['transmission cooler', 'transmission cooler line'], 'Medium', '$$'), 'fan']);
code('P0234', 'Turbo overboost', 'The turbo is making more boost than it should. The engine may go into limp mode to protect itself.', 'soon', ['d_power', 'l_cel'], ['turboAct', c('Boost control solenoid or its hoses', 'Check the thin vacuum hoses to the turbo actuator for splits or wrong routing.', ['turbo boost control solenoid', 'vacuum hose'], 'Easy', '$'), 'mapSensor']);
code('P0299', 'Turbo underboost', 'The turbo is not making enough boost. You will feel a lack of power, especially when overtaking or going uphill.', 'soon', ['d_power', 'n_hiss', 's_black'], ['boostLeak', 'turboAct', c('Boost control solenoid or its hoses', 'Check the thin vacuum hoses to the turbo actuator for splits.', ['turbo boost control solenoid', 'vacuum hose'], 'Easy', '$'), 'mapSensor', 'egr']);

/* --- misfire and ignition --- */
code('P0300', 'Random or multiple cylinder misfire', 'More than one cylinder is misfiring. If the check engine light is flashing, slow down and get it checked: unburnt fuel can overheat the catalytic converter.', 'soon', ['d_misfire', 'l_cel_flash', 'l_cel', 'd_vib_idle', 'd_power'], ['plugs', 'vacuum', 'fuelPress', 'coil', 'fuelQuality', 'timing']);
code('P0320', 'Engine speed signal missing or wrong', 'The computer is not getting a clean engine speed signal. The car may cut out or not start.', 'soon', ['st_crank', 'd_misfire'], ['crank', 'wiring']);
code('P0325', 'Knock sensor circuit, bank 1', 'The computer cannot read the knock sensor, so it holds back the timing to stay safe. Power drops a little.', 'ok', ['d_power', 'l_cel'], ['wiring', 'knock']);
code('P0327', 'Knock sensor signal low, bank 1', 'The knock sensor signal is weak or missing.', 'ok', ['d_power', 'l_cel'], ['wiring', 'knock']);
code('P0328', 'Knock sensor signal high, bank 1', 'The knock sensor is hearing a lot of knocking. It may be real knocking from poor fuel or a loose part, or a faulty sensor.', 'soon', ['n_knock', 'd_power'], ['fuelQuality', 'knock', 'wiring']);
code('P0335', 'Crankshaft position sensor circuit', 'The computer cannot see the crankshaft turning. The car may cut out while driving or crank without starting.', 'soon', ['st_crank', 'd_misfire'], ['crank', 'wiring', 'battery']);
code('P0336', 'Crankshaft position sensor range or performance', 'The crankshaft signal is unsteady, often a failing sensor or a damaged reluctor ring.', 'soon', ['st_crank', 'd_misfire'], ['crank', 'wiring']);
code('P0340', 'Camshaft position sensor circuit', 'The computer cannot see the camshaft. Starting may take longer and power may drop.', 'soon', ['st_crank', 'd_power'], ['cam', 'wiring', 'timing']);
code('P0341', 'Camshaft position sensor range or performance', 'The camshaft signal does not line up with the crankshaft.', 'soon', ['st_crank', 'd_power', 'n_cold_rattle'], ['cam', 'timing', 'wiring']);
code('P0365', 'Exhaust camshaft position sensor circuit, bank 1', 'The computer cannot read the exhaust camshaft sensor.', 'soon', ['st_crank', 'd_power'], ['cam', 'wiring']);
code('P0380', 'Glow plug circuit', 'One or more glow plugs, or their relay, is not working. Cold starts get harder.', 'ok', ['st_crank', 's_white'], ['glow', 'wiring']);

/* --- emissions --- */
code('P0400', 'EGR flow problem', 'The exhaust gas recirculation system is not flowing as expected.', 'soon', ['d_power', 'd_vib_idle', 'l_cel'], ['egr', 'egrCooler']);
code('P0401', 'EGR flow too low', 'Not enough exhaust gas is being recirculated. Usually carbon blocking the EGR valve or passages.', 'ok', ['l_cel', 'n_knock'], ['egr', 'egrCooler', 'vacuum']);
code('P0402', 'EGR flow too high', 'Too much exhaust gas is getting into the intake, often a valve stuck open. Expect a rough idle or stalling.', 'soon', ['d_vib_idle', 'st_crank', 's_black'], ['egr']);
code('P0403', 'EGR control circuit', 'The computer cannot operate the EGR valve, usually a wiring or valve motor fault.', 'ok', ['l_cel'], ['wiring', 'egr']);
code('P0404', 'EGR range or performance', 'The EGR valve is not moving to where the computer asked.', 'soon', ['d_power', 'd_vib_idle'], ['egr', 'wiring']);
code('P0405', 'EGR position sensor signal low', 'The EGR position sensor signal is too low.', 'ok', ['l_cel'], ['wiring', 'egr']);
code('P0410', 'Secondary air injection system', 'The system that pumps fresh air into the exhaust on cold starts is not working. Often a seized pump or stuck valve.', 'ok', ['l_cel', 'n_whine_speed'], [c('Secondary air pump', 'It should whirr for about a minute after a cold start. Silence means it may have seized.', ['secondary air pump', 'secondary air pump relay'], 'Medium', '$$'), c('Secondary air check valve', 'Water from the exhaust can corrode this valve shut.', ['secondary air check valve'], 'Medium', '$')]);
code('P0420', 'Catalytic converter efficiency below threshold, bank 1', 'The catalytic converter is not cleaning the exhaust well enough. The car usually drives normally, but it may fail an emissions test.', 'ok', ['l_cel', 'sm_egg'], [c('Fix any misfire or rich running first', 'Look for other codes such as P0300 or P0172 and fix those first: they cause P0420.', ['spark plugs', 'ignition coil'], 'Easy', '$'), 'exhLeak', 'o2', 'cat']);
code('P0430', 'Catalytic converter efficiency below threshold, bank 2', 'The catalytic converter on the second cylinder bank is not cleaning the exhaust well enough.', 'ok', ['l_cel', 'sm_egg'], [c('Fix any misfire or rich running first', 'Look for other codes such as P0300 or P0175 and fix those first.', ['spark plugs', 'ignition coil'], 'Easy', '$'), 'exhLeak', 'o2', 'cat']);

/* --- fuel vapour (EVAP) --- */
code('P0440', 'Fuel vapour (EVAP) system fault', 'The system that traps petrol vapour has a fault. Safe to drive. Often just the fuel cap.', 'ok', ['l_cel', 'sm_fuel'], ['fuelCap', 'purge', 'vent', 'evapHose']);
code('P0441', 'EVAP incorrect purge flow', 'Vapour is not being drawn from the canister as expected.', 'ok', ['l_cel'], ['purge', 'evapHose', 'vent']);
code('P0442', 'EVAP small leak detected', 'There is a small leak in the fuel vapour system. Safe to drive.', 'ok', ['l_cel', 'sm_fuel'], ['fuelCap', 'evapHose', 'purge', 'vent']);
code('P0443', 'EVAP purge valve circuit', 'The computer cannot control the purge valve, usually its plug or the valve itself.', 'ok', ['l_cel'], ['purge', 'wiring']);
code('P0446', 'EVAP vent control circuit', 'The vent valve near the fuel tank is not working. It may click off the fuel pump early when filling up.', 'ok', ['l_cel'], ['vent', 'wiring']);
code('P0449', 'EVAP vent valve circuit', 'The computer cannot operate the vent valve near the fuel tank.', 'ok', ['l_cel'], ['vent', 'wiring']);
code('P0451', 'Fuel tank pressure sensor range or performance', 'The tank pressure reading looks wrong.', 'ok', ['l_cel'], [c('Fuel tank pressure sensor', 'Usually on top of the tank or near the canister.', ['fuel tank pressure sensor'], 'Medium', '$'), 'fuelCap']);
code('P0455', 'EVAP large leak detected', 'There is a big leak in the fuel vapour system. Most often the fuel cap is missing or not tightened.', 'ok', ['l_cel', 'sm_fuel'], ['fuelCap', 'evapHose', 'purge', 'vent']);
code('P0456', 'EVAP very small leak detected', 'There is a very small vapour leak. Safe to drive. Hard to find without a smoke test.', 'ok', ['l_cel'], ['fuelCap', 'evapHose', 'purge', 'vent']);
code('P0457', 'EVAP leak, fuel cap loose or off', 'The fuel cap is loose or missing.', 'ok', ['l_cel', 'sm_fuel'], ['fuelCap', 'evapHose']);
code('P0496', 'EVAP purge flow when it should be off', 'The purge valve is letting vapour through when it should be closed. The car may be hard to start after filling up.', 'ok', ['l_cel', 'st_crank'], ['purge']);

/* --- speed, idle, sensors --- */
code('P0461', 'Fuel level sensor range or performance', 'The fuel gauge reading does not make sense. The gauge may jump or read wrong.', 'ok', [], [c('Fuel level sender', 'The sender sits in the tank with the pump and wears out.', ['fuel level sending unit'], 'Medium', '$$'), 'wiring']);
code('P0480', 'Cooling fan relay circuit', 'The computer cannot switch the radiator fan on. Watch the temperature gauge in traffic.', 'soon', ['d_overheat_traffic', 'l_temp', 'e_fan'], ['fan', 'fuse', 'wiring']);
code('P0500', 'Vehicle speed sensor', 'The computer cannot read road speed. The speedometer may stop and an automatic may shift badly.', 'soon', ['d_shift', 'l_abs'], [c('Vehicle speed sensor', 'Many cars take road speed from the ABS wheel sensors, so check for ABS codes too.', ['vehicle speed sensor', 'ABS wheel speed sensor'], 'Easy', '$'), 'wiring']);
code('P0505', 'Idle control system', 'The engine cannot hold a steady idle. It may stall or idle high.', 'soon', ['d_vib_idle', 'st_crank'], ['throttle', c('Idle air control valve (older cars)', 'Clean it with throttle body cleaner; it clogs with carbon.', ['idle air control valve'], 'Easy', '$'), 'vacuum']);
code('P0506', 'Idle speed lower than expected', 'The engine idles too low and may stall at the lights.', 'soon', ['d_vib_idle', 'st_crank'], ['throttle', 'vacuum', 'airFilter']);
code('P0507', 'Idle speed higher than expected', 'The engine idles too high, often an air leak.', 'ok', ['d_vib_idle'], ['vacuum', 'throttle']);
code('P0520', 'Oil pressure sensor circuit', 'The computer cannot read the oil pressure sensor. Check the oil level now to be safe.', 'soon', ['l_oil'], ['oilLevel', 'oilSensor', 'wiring']);
code('P0521', 'Oil pressure sensor range or performance', 'The oil pressure reading looks wrong. Check the oil level now.', 'soon', ['l_oil'], ['oilLevel', 'oilSensor', 'oilPump']);
code('P0524', 'Engine oil pressure too low', 'The engine is not getting enough oil pressure. Stop and turn the engine off: running without oil pressure destroys an engine in minutes.', 'stop', ['l_oil', 'n_knock', 'n_tick'], ['oilLevel', 'oilSensor', 'oilPump']);
code('P0530', 'AC refrigerant pressure sensor circuit', 'The AC pressure sensor is not reading, so the AC compressor may not switch on.', 'ok', ['d_ac'], [c('AC pressure sensor', 'Usually on the metal AC pipe near the front of the car.', ['AC pressure sensor'], 'Medium', '$'), 'wiring']);
code('P0562', 'System voltage low', 'The car\'s electrical voltage is too low. The battery may soon go flat.', 'soon', ['l_batt', 'e_dim', 'st_slow', 'e_batt_drain'], ['battery', 'ground', c('Alternator', 'Running voltage under 13.5 V points to the alternator.', ['alternator', 'alternator belt'], 'Medium', '$$')]);
code('P0563', 'System voltage high', 'The charging voltage is too high, which can damage the battery and electronics.', 'soon', ['l_batt', 'e_dim'], [c('Alternator voltage regulator', 'Running voltage over 15 V means the regulator has failed.', ['alternator', 'voltage regulator'], 'Medium', '$$'), 'ground']);
code('P0571', 'Brake light switch circuit', 'The computer cannot read the brake pedal switch. Brake lights or cruise control may not work.', 'soon', [], [c('Brake light switch', 'Ask someone to check the brake lights while you press the pedal.', ['brake light switch'], 'Easy', '$'), 'fuse']);

/* --- computer and outputs --- */
code('P0600', 'Engine computer communication fault', 'The engine computer has a problem talking to another module.', 'soon', ['l_cel'], ['can', 'module']);
code('P0601', 'Engine computer memory error', 'The engine computer found an error in its own memory. Often fixed by a software reflash.', 'soon', ['l_cel', 'st_crank'], [c('ECU software reflash', 'A dealer or specialist reprograms the computer.', ['ECU software update'], 'Pro', '$$'), 'module']);
code('P0606', 'Engine computer processor fault', 'The engine computer has an internal fault. Check the battery and earth straps first, they often cause it.', 'soon', ['l_cel', 'st_crank', 'd_power'], ['battery', 'ground', 'module']);
code('P0627', 'Fuel pump control circuit', 'The computer cannot control the fuel pump. The car may not start or may cut out.', 'soon', ['st_crank'], ['fuse', 'wiring', c('Fuel pump control module', 'Some cars have a separate module, often under the rear seat or in the boot.', ['fuel pump control module', 'fuel pump relay'], 'Medium', '$$')]);
code('P0638', 'Throttle actuator control range or performance', 'The electronic throttle is not moving as asked. The car may go into limp mode.', 'soon', ['d_power'], ['throttle', 'wiring']);
code('P0641', 'Sensor reference voltage A circuit', 'The 5 V feed to several sensors is shorted. Many sensor codes appear together.', 'soon', ['d_power', 'st_crank'], ['wiring', c('A shorted sensor on the same feed', 'Unplug sensors one at a time until the voltage comes back.', ['throttle position sensor', 'MAP sensor', 'camshaft position sensor'], 'Pro', '$')]);

/* --- automatic gearbox --- */
code('P0700', 'Gearbox control system fault', 'The gearbox computer has stored its own fault. This code only says there is one: a scan of the gearbox module shows which.', 'soon', ['l_trans', 'd_shift'], ['atf', 'transSol', 'tcm']);
code('P0705', 'Gear range sensor circuit', 'The gearbox does not know which gear the lever is in. The car may not start in Park or show the wrong gear.', 'soon', ['d_shift', 'st_crank'], [c('Gear range (neutral safety) switch', 'Sits on the side of the gearbox where the gear cable connects. Often needs adjusting or cleaning.', ['transmission range sensor'], 'Medium', '$'), 'wiring']);
code('P0715', 'Gearbox input speed sensor', 'The gearbox cannot read the input shaft speed, so shifting gets harsh or it locks in one gear.', 'soon', ['d_shift', 'l_trans'], [c('Input speed sensor', 'Bolted to the gearbox case.', ['transmission input speed sensor'], 'Medium', '$'), 'wiring', 'atf']);
code('P0720', 'Gearbox output speed sensor', 'The gearbox cannot read the output shaft speed. The speedometer may also stop.', 'soon', ['d_shift', 'l_trans'], [c('Output speed sensor', 'Bolted to the gearbox case.', ['transmission output speed sensor'], 'Medium', '$'), 'wiring']);
code('P0730', 'Incorrect gear ratio', 'The gearbox is slipping: engine and wheel speed do not match the gear it is in.', 'soon', ['d_shift', 'l_trans', 'd_power'], ['atf', 'transSol', c('Worn clutches inside the gearbox', 'If the fluid is full and the solenoids test fine, the gearbox needs repair or replacing.', ['transmission rebuild kit', 'transmission assembly'], 'Pro', '$$$')]);
code('P0740', 'Torque converter clutch circuit', 'The torque converter lock-up is not working. Fuel use rises and you may feel a shudder at steady speed.', 'soon', ['d_judder', 'd_shift'], ['atf', 'transSol', c('Torque converter', 'If the solenoid tests fine, the converter itself may be worn.', ['torque converter'], 'Pro', '$$$')]);
code('P0741', 'Torque converter clutch stuck off', 'The torque converter will not lock up. Revs stay higher on the highway.', 'soon', ['d_judder', 'd_shift'], ['atf', 'transSol', c('Torque converter', 'A garage tests it once the fluid and solenoid are ruled out.', ['torque converter'], 'Pro', '$$$')]);
code('P0746', 'Gearbox pressure control solenoid A', 'The gearbox cannot control its oil pressure properly. Shifts get harsh or slip.', 'soon', ['d_shift', 'l_trans', 'd_judder'], ['atf', 'transSol', 'tcm']);
code('P0750', 'Shift solenoid A', 'One of the solenoids that changes gear is not working. The gearbox may stay in one gear.', 'soon', ['d_shift', 'l_trans'], ['atf', 'transSol', 'wiring']);
code('P0755', 'Shift solenoid B', 'One of the solenoids that changes gear is not working.', 'soon', ['d_shift', 'l_trans'], ['atf', 'transSol', 'wiring']);
code('P0760', 'Shift solenoid C', 'One of the solenoids that changes gear is not working.', 'soon', ['d_shift', 'l_trans'], ['atf', 'transSol', 'wiring']);
code('P0776', 'Gearbox pressure control solenoid B', 'The gearbox cannot control its oil pressure properly. Common on CVT and DSG gearboxes.', 'soon', ['d_shift', 'l_trans', 'd_judder'], ['atf', 'transSol', 'tcm']);
code('P0868', 'Gearbox fluid pressure low', 'The gearbox oil pressure is too low. Often low fluid. Driving on can damage it.', 'stop', ['d_shift', 'l_trans', 'k_atf'], ['atf', c('Gearbox oil pump or filter', 'A blocked filter starves the pump.', ['transmission filter', 'transmission oil pump'], 'Pro', '$$'), 'transSol']);
code('P0894', 'Gearbox component slipping', 'Something inside the gearbox is slipping.', 'soon', ['d_shift', 'l_trans', 'd_power'], ['atf', 'transSol', c('Worn clutches inside the gearbox', 'If fluid and solenoids are fine, the gearbox needs repair.', ['transmission rebuild kit', 'transmission assembly'], 'Pro', '$$$')]);

/* --- P2 range: newer generic codes --- */
code('P2002', 'Diesel particulate filter efficiency below threshold', 'The DPF is not filtering properly, often because it is cracked or because its sensor is faulty.', 'soon', ['l_dpf', 's_black'], ['dpfSensor', 'dpf']);
code('P2004', 'Intake manifold runner stuck open, bank 1', 'The flaps inside the intake manifold are stuck. Power at low revs drops.', 'ok', ['d_power', 'l_cel'], [c('Intake manifold runner flaps or actuator', 'Carbon or a broken linkage stops the flaps moving. Look at the actuator arm on the side of the manifold.', ['intake manifold runner control actuator', 'intake manifold'], 'Medium', '$$'), 'vacuum']);
code('P2015', 'Intake manifold runner position sensor, bank 1', 'The sensor on the intake flaps reads out of range, often a broken flap linkage.', 'ok', ['d_power', 'l_cel'], [c('Intake manifold runner actuator or linkage', 'Look for a snapped plastic arm on the side of the manifold.', ['intake manifold runner control actuator', 'intake manifold'], 'Medium', '$$')]);
code('P2096', 'Fuel trim too lean after the catalyst, bank 1', 'The rear oxygen sensor sees a lean exhaust, often an exhaust leak.', 'ok', ['l_cel'], ['exhLeak', 'vacuum', 'o2']);
code('P2097', 'Fuel trim too rich after the catalyst, bank 1', 'The rear oxygen sensor sees a rich exhaust.', 'ok', ['l_cel', 'sm_egg'], ['o2', 'injector', 'cat']);
code('P2101', 'Throttle motor control range or performance', 'The electronic throttle motor is not working right. The car may go into limp mode.', 'soon', ['d_power'], ['throttle', 'wiring']);
code('P2111', 'Throttle stuck open', 'The throttle is not closing as it should. The engine may rev high.', 'stop', ['d_power', 'd_vib_idle'], ['throttle']);
code('P2112', 'Throttle stuck closed', 'The throttle is not opening as it should. Expect very little power.', 'soon', ['d_power'], ['throttle']);
code('P2119', 'Throttle body range or performance', 'The throttle is not moving where it was asked. Limp mode is common.', 'soon', ['d_power', 'd_vib_idle'], ['throttle', 'wiring']);
code('P2135', 'Throttle position sensor A and B disagree', 'The two throttle sensors give different readings, so the car goes into limp mode to be safe.', 'soon', ['d_power'], ['throttle', 'wiring']);
code('P2138', 'Accelerator pedal sensors D and E disagree', 'The two accelerator pedal sensors give different readings. The car may limit power.', 'soon', ['d_power'], ['pedal', 'wiring']);
code('P2181', 'Cooling system performance', 'The engine is running hotter or colder than expected. Check the coolant level.', 'soon', ['l_temp', 'd_overheat_traffic', 'e_heater'], ['coolantLow', 'thermostat', 'ectSensor', 'fan']);
code('P2187', 'Running lean at idle, bank 1', 'There is too much air at idle, nearly always a vacuum leak.', 'soon', ['d_vib_idle', 'l_cel'], ['vacuum', 'maf', 'injector']);
code('P2188', 'Running rich at idle, bank 1', 'There is too much fuel at idle.', 'soon', ['d_vib_idle', 'sm_fuel'], ['injector', 'purge', 'maf']);
code('P2195', 'Front oxygen sensor stuck lean, bank 1', 'The front oxygen sensor keeps reading lean. It may be a real lean condition or a lazy sensor.', 'soon', ['l_cel', 'd_vib_idle'], ['vacuum', 'o2', 'exhLeak', 'maf']);
code('P2196', 'Front oxygen sensor stuck rich, bank 1', 'The front oxygen sensor keeps reading rich.', 'soon', ['l_cel', 'sm_fuel'], ['o2', 'injector', 'maf']);
code('P2263', 'Turbo boost system performance', 'The turbo is not giving the boost asked for. Common on diesels with soot build-up.', 'soon', ['d_power', 's_black', 'n_hiss'], ['boostLeak', 'turboAct', 'mapSensor', 'egr']);
code('P2270', 'Rear oxygen sensor stuck lean, bank 1', 'The rear oxygen sensor keeps reading lean, often an exhaust leak near it.', 'ok', ['l_cel'], ['exhLeak', 'o2']);
code('P2279', 'Intake air system leak', 'Air is getting into the engine without being measured. Often a split intake boot or a loose hose.', 'soon', ['d_vib_idle', 'n_hiss', 'd_power'], ['vacuum', 'airFilter', 'boostLeak']);
code('P2452', 'DPF pressure sensor circuit', 'The sensor that measures how full the DPF is has a fault. The DPF may stop regenerating.', 'soon', ['l_dpf', 'd_power'], ['dpfSensor', 'wiring']);
code('P2453', 'DPF pressure sensor range or performance', 'The DPF pressure reading does not make sense, often a cracked or blocked sensor hose.', 'soon', ['l_dpf', 'd_power'], ['dpfSensor', 'dpf']);
code('P2459', 'DPF regenerating too often', 'The DPF is clogging up faster than normal. Often short trips, or an injector or EGR problem making extra soot.', 'soon', ['l_dpf', 's_black'], ['dpf', 'egr', 'injector', 'dpfSensor']);
code('P2463', 'DPF soot build-up too high', 'The diesel particulate filter is full of soot. Do not ignore it: it can block the exhaust and damage the turbo.', 'soon', ['l_dpf', 'd_power', 's_black'], ['dpf', 'dpfSensor', 'egr']);
code('P2563', 'Turbo boost control position sensor', 'The sensor that reports the turbo vane position reads out of range.', 'soon', ['d_power'], ['turboAct', 'wiring']);
code('P2610', 'Engine computer internal engine-off timer', 'The computer\'s internal timer has a fault. Often set after the battery goes flat.', 'ok', ['l_cel'], ['battery', 'module']);

/* --- network (U) --- */
code('U0001', 'High speed CAN network fault', 'The modules in the car cannot talk to each other properly. Several warning lights may come on together.', 'soon', ['l_cel', 'l_abs', 'l_airbag'], ['can', 'wiring', 'module']);
code('U0073', 'Network communication bus off', 'A module has stopped talking on the car\'s network.', 'soon', ['l_cel', 'l_abs'], ['can', 'wiring', 'module']);
code('U0100', 'Lost communication with the engine computer', 'Other modules cannot hear the engine computer. The car may not start.', 'soon', ['st_crank', 'l_cel'], ['can', 'fuse', 'module']);
code('U0101', 'Lost communication with the gearbox computer', 'Other modules cannot hear the gearbox computer. The gearbox may go into limp mode.', 'soon', ['l_trans', 'd_shift'], ['can', 'fuse', 'module']);
code('U0121', 'Lost communication with the ABS module', 'Other modules cannot hear the ABS module. ABS and stability control may be off: brake gently.', 'soon', ['l_abs'], ['can', 'fuse', 'module']);
code('U0140', 'Lost communication with the body control module', 'Other modules cannot hear the body control module. Lights, locks or wipers may act oddly.', 'soon', ['e_batt_drain'], ['can', 'fuse', 'module']);
code('U0155', 'Lost communication with the instrument cluster', 'Other modules cannot hear the dashboard. Gauges may stop working.', 'soon', [], ['can', 'fuse', 'module']);

/* --- chassis (C) --- */
['Left front', 'Right front', 'Left rear', 'Right rear'].forEach((w, i) => {
  code(['C0035', 'C0040', 'C0045', 'C0050'][i], `${w} wheel speed sensor circuit`, `The ABS cannot read the ${w.toLowerCase()} wheel speed. ABS and stability control are switched off: brake gently and leave more room.`, 'soon', ['l_abs'], ['wheelSpeed', 'wiring']);
});

/* --- patterns: one entry per cylinder or sensor --- */
for (let n = 1; n <= 12; n++) {
  const pad = String(n).padStart(2, '0');
  code('P03' + pad, `Cylinder ${n} misfire`, `Cylinder ${n} is misfiring. If the check engine light is flashing, slow down and get it checked: unburnt fuel can overheat the catalytic converter.`, 'soon', ['d_misfire', 'l_cel_flash', 'l_cel', 'd_vib_idle', 'd_power'],
    [c(`Ignition coil on cylinder ${n}`, `Swap the coil from cylinder ${n} with the one next to it and clear the code. If the misfire moves, replace that coil.`, ['ignition coil'], 'Easy', '$'),
     c(`Spark plug on cylinder ${n}`, 'Pull the plug: oil, heavy soot, a cracked white tip or a wide gap means it should be replaced. Change them as a set.', ['spark plugs'], 'Easy', '$'),
     c(`Fuel injector on cylinder ${n}`, 'If the misfire stays on the same cylinder after swapping the coil and plug, the injector is next. A garage can test it.', ['fuel injector', 'injector seal kit'], 'Medium', '$$'),
     c('Low compression on that cylinder', 'A compression test shows a worn valve or ring. Do this before spending a lot on parts.', ['compression test', 'valve stem seals', 'cylinder head gasket'], 'Pro', '$$$')]);
  code('P02' + pad, `Cylinder ${n} injector circuit`, `The computer sees an electrical fault on the cylinder ${n} injector. That cylinder will misfire.`, 'soon', ['d_misfire', 'l_cel', 'd_vib_idle'],
    ['wiring', c(`Fuel injector on cylinder ${n}`, 'Measure the injector\'s resistance and compare it with the others.', ['fuel injector'], 'Medium', '$$')]);
  const coilLetter = 'ABCDEFGHIJKL'[n - 1];
  code('P03' + (50 + n), `Ignition coil ${coilLetter} circuit (usually cylinder ${n})`, `The computer sees an electrical fault on ignition coil ${coilLetter}. That cylinder will misfire.`, 'soon', ['d_misfire', 'l_cel', 'd_vib_idle'],
    [c(`Ignition coil ${coilLetter}`, 'Check the coil plug first. If it is clean and tight, swap the coil with a neighbour to confirm.', ['ignition coil'], 'Easy', '$'), 'wiring']);
}
[['013', 1, 1], ['015', 2, 1]].forEach(([pre, bank, s]) => {
  const kinds = ['circuit fault', 'signal low', 'signal high', 'slow response', 'no activity', 'heater circuit'];
  kinds.forEach((k, i) => {
    const id = 'P' + pre + i;
    code(id, `Front oxygen sensor ${k}, bank ${bank}`, `The oxygen sensor before the catalytic converter on bank ${bank} reports a ${k}. Fuel use can go up.`, 'ok', ['l_cel', 'd_vib_idle'],
      i === 5 ? ['fuse', 'o2', 'wiring'] : i === 1 ? ['vacuum', 'exhLeak', 'o2', 'wiring'] : i === 2 ? ['o2', 'injector', 'wiring'] : ['o2', 'exhLeak', 'wiring']);
  });
});
[['0136', 1], ['0156', 2]].forEach(([start, bank]) => {
  const kinds = ['circuit fault', 'signal low', 'signal high', 'slow response', 'no activity', 'heater circuit'];
  kinds.forEach((k, i) => {
    const id = 'P' + String(+start + i).padStart(4, '0');
    code(id, `Rear oxygen sensor ${k}, bank ${bank}`, `The oxygen sensor after the catalytic converter on bank ${bank} reports a ${k}. The car usually drives normally.`, 'ok', ['l_cel'],
      i === 5 ? ['fuse', 'o2', 'wiring'] : ['o2', 'exhLeak', 'wiring']);
  });
});

/* --- reading any code --- */
const CODE_RE = /\b(?:(P)\s?-?\s?|([BCU])-?)([0-3][0-9A-F]{3})\b/gi;
function findCodes(text){
  const out = []; let m; CODE_RE.lastIndex = 0;
  while ((m = CODE_RE.exec(String(text || ''))) && out.length < 5) { const id = ((m[1] || m[2]) + m[3]).toUpperCase(); if (!out.includes(id)) out.push(id); }
  return out;
}
const CODE_SYS = { P: 'Engine and gearbox', B: 'Body (airbags, seats, climate, lights)', C: 'Chassis (brakes, ABS, steering, suspension)', U: 'Network (how the car\'s modules talk to each other)' };
const P_AREA = { '0': 'fuel, air and emissions', '1': 'fuel and air metering', '2': 'fuel injectors', '3': 'ignition and misfires', '4': 'emissions controls', '5': 'speed, idle and electrical inputs', '6': 'engine computer and outputs', '7': 'gearbox', '8': 'gearbox', '9': 'gearbox', 'A': 'hybrid system', 'B': 'hybrid system', 'C': 'hybrid system' };
function codeInfo(id){
  id = String(id || '').toUpperCase();
  if (CODES[id]) return { ...CODES[id], known: true };
  const sys = id[0], d1 = id[1], d2 = id[2];
  const maker = (sys === 'P' && (d1 === '1' || (d1 === '3' && d2 <= '3'))) || (sys !== 'P' && (d1 === '1' || d1 === '2'));
  const area = sys === 'P' && d1 === '0' ? P_AREA[d2] : '';
  const t = `${CODE_SYS[sys] || 'Unknown'} code${area ? ' (' + area + ')' : ''}`;
  const m = (maker ? 'This is a maker-specific code, so its exact meaning depends on your make. ' : 'This code is not in our list yet. ') + `It belongs to the ${(CODE_SYS[sys] || 'unknown').split(' (')[0].toLowerCase()} system${area ? ', in the ' + area + ' area' : ''}. Searching the code with your make and model will show the exact meaning.`;
  const sym = sys === 'B' ? (d2 === '0' ? ['l_airbag'] : []) : sys === 'C' ? ['l_abs'] : sys === 'U' ? ['l_cel'] : d2 === '3' ? ['d_misfire', 'l_cel'] : ['7', '8', '9'].includes(d2) ? ['l_trans', 'd_shift'] : ['l_cel'];
  return { id, t, m, u: 'soon', sym, causes: [], known: false, maker };
}
