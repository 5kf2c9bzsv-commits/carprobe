/* ===== CarScope data: STARTER NOTES, to be reviewed by a mechanic before launch =====
   Weak point fields:
   id, t (title), sys (system), y [fromYear, toYear] (years most affected), yn (years/engine note),
   sev 1-3, signs [], check [] (easy ways to confirm), notIt (how to rule it out),
   parts [] (what to search for), diy 'Easy'|'Medium'|'Pro', cost '$'|'$$'|'$$$', tags [] (symptom ids)
*/
const WP = {};
function wp(o){ WP[o.id]=o; return o.id; }

/* ---------- shared weak points ---------- */
wp({id:'theta2-bearing',t:'Engine rod bearing failure (Theta II engine)',sys:'Engine',y:[2011,2019],yn:'2.0 / 2.4 GDI and 2.0 turbo Theta II engines',sev:3,
 signs:['Knocking from the bottom of the engine that gets faster with revs','Check engine light, sometimes flashing','Engine using oil between changes','Stalling or loss of power while driving'],
 check:['With the engine warm, listen at idle and at 2,000-3,000 rpm: a deep knock that follows revs points to bearings','Check the oil level on the dipstick: low oil makes this much worse','Look at drained oil or the filter for shiny metal flakes','Ask a Hyundai/Kia dealer to check the VIN: many of these engines are covered by an extended engine warranty and knock-sensor software update'],
 notIt:'A light ticking at the top of the engine that does not change with load is usually injectors or valves, not bearings.',
 parts:['engine assembly (long block)','connecting rod bearings','engine oil and filter'],diy:'Pro',cost:'$$$',tags:['n_knock','l_cel','d_oilburn','d_power']});
wp({id:'mdps-coupler',t:'Steering column coupler clicking',sys:'Steering',y:[2010,2016],yn:'Electric power steering (MDPS) models',sev:1,
 signs:['Click or clunk felt through the steering wheel','Worst when turning slowly or parking','Gets louder over time'],
 check:['Engine on, car standing still: turn the wheel quickly left and right a little. A knock you feel in your hands is the coupler','No noise with the engine off but noise when on points to the motor coupling'],
 notIt:'If the clunk comes from the wheels over bumps rather than through the wheel itself, look at suspension links instead.',
 parts:['steering column flexible coupler','MDPS coupling'],diy:'Medium',cost:'$',tags:['n_click_turn','n_clunk_bump']});
wp({id:'jatco-cvt',t:'CVT gearbox wear (Jatco CVT)',sys:'Gearbox',y:[2007,2020],yn:'Automatic CVT models',sev:3,
 signs:['Whine or hum that rises with speed','Shudder or judder pulling away','Revs flare without the car speeding up','Limp mode or gearbox warning when hot'],
 check:['Drive gently from 0 to 60 km/h with the radio off and listen for a rising whine','Accelerate gently: revs climbing with no extra speed means the belt is slipping','Scan for codes such as P17F0, P0746 or P0776','Ask when the CVT fluid was last changed: old fluid is the biggest cause'],
 notIt:'A whine that changes with engine speed while parked is more likely a belt pulley or alternator.',
 parts:['CVT fluid to the maker spec (e.g. Nissan NS-3, Mitsubishi J4)','CVT valve body','CVT step motor','CVT transmission assembly'],diy:'Pro',cost:'$$$',tags:['n_whine_speed','d_judder','d_shift','l_trans']});
wp({id:'ign-coil',t:'Ignition coil misfire',sys:'Engine',y:[2000,2030],yn:'Petrol engines with coil-on-plug',sev:1,
 signs:['Rough idle or shaking','Flashing check engine light under load','Loss of power, higher fuel use'],
 check:['Scan for codes P0300-P0306: the last digit is the cylinder','Swap the coil from the misfiring cylinder to another one. If the code moves with it, the coil is bad','If the code stays on the same cylinder, check the spark plug and injector instead'],
 notIt:'If all cylinders misfire together (P0300 only), look at vacuum leaks or fuel pressure.',
 parts:['ignition coil','spark plugs'],diy:'Easy',cost:'$',tags:['d_misfire','l_cel','l_cel_flash','d_power']});
wp({id:'engine-mount',t:'Worn engine mounts',sys:'Engine',y:[2000,2030],yn:'High mileage',sev:1,
 signs:['Vibration in the cabin at idle in Drive','Clunk when shifting between Drive and Reverse','Engine rocks when accelerating'],
 check:['Hold the brake firmly, shift between D and R and watch the engine with the bonnet open. Big movement means a weak mount','Look for cracked rubber or fluid leaking from hydraulic mounts'],
 notIt:'Vibration only while moving at speed is more likely wheel balance or driveshafts.',
 parts:['engine mount','transmission mount'],diy:'Medium',cost:'$$',tags:['d_vib_idle','n_clunk_bump']});
wp({id:'toyota-oil',t:'Excessive oil consumption (piston rings)',sys:'Engine',y:[2005,2011],yn:'Toyota 1ZZ-FE, 2AZ-FE and early 2ZR-FE engines',sev:2,
 signs:['Oil level drops more than 1 litre per 1,500 km','Blue smoke on start-up or hard acceleration','Oily, sooty spark plugs'],
 check:['On level ground with a cold engine, note the dipstick level, then check again after 1,000 km','Wipe inside the tailpipe: black oily soot means oil is burning','Remove a spark plug and look for wet oily deposits'],
 notIt:'If the level stays steady between changes, the engine is not burning oil. Look for leaks underneath instead.',
 parts:['PCV valve','piston ring set','valve stem seals'],diy:'Pro',cost:'$$$',tags:['d_oilburn','s_blue']});
wp({id:'water-pump',t:'Water pump leak or noise',sys:'Cooling',y:[2000,2030],yn:'',sev:2,
 signs:['Coolant level keeps dropping','Pink, green or white crust near the pump','Whine or grinding from the belt area','Sweet smell after driving'],
 check:['Engine cold: look at the pump weep hole for dried coolant crust','Remove the drive belt and wiggle the pump pulley. Any play or rough feel means a worn bearing','Put a sheet of cardboard under the engine overnight and check the drip colour'],
 notIt:'If the crust is at a hose clamp or the radiator, fix that part instead.',
 parts:['water pump','water pump gasket','coolant'],diy:'Medium',cost:'$$',tags:['k_coolant','l_temp','n_squeal']});
wp({id:'timing-chain',t:'Timing chain stretch',sys:'Engine',y:[2007,2016],yn:'',sev:3,
 signs:['Rattle for 1-3 seconds on a cold start','Check engine light with cam/crank correlation codes','Rough running or loss of power'],
 check:['Leave the car overnight and listen at cold start with the bonnet open','Scan for P0016, P0017, P0008 or similar cam timing codes','A mechanic can read cam deviation values live with a scan tool'],
 notIt:'A rattle under the car that changes over bumps is usually a loose heat shield.',
 parts:['timing chain kit','timing chain tensioner','timing chain guides'],diy:'Pro',cost:'$$$',tags:['n_cold_rattle','l_cel']});
wp({id:'pcv-sep',t:'PCV valve / oil separator failure',sys:'Engine',y:[2008,2030],yn:'Turbo petrol engines',sev:1,
 signs:['Whistle or hiss at idle','Rough idle, lean codes (P0171)','Oil consumption or oil leaks from seals'],
 check:['With the engine idling, carefully open the oil filler cap: strong suction or a change in whistle means the PCV has failed','Listen near the valve cover for a whistle'],
 notIt:'Light, steady suction at the oil cap is normal.',
 parts:['PCV valve','oil separator','valve cover with PCV'],diy:'Easy',cost:'$',tags:['n_hiss','d_misfire','l_cel','d_oilburn']});

/* ---------- models ---------- */
/* ---------- general weak points, used for cars without model-specific notes ---------- */
wp({id:'turbo-wear',t:'Turbo wear or boost leak',sys:'Engine',y:[2000,2030],yn:'Turbocharged engines',sev:2,signs:['Loss of power, especially when accelerating hard','Whistle or siren-like noise that rises with boost','Blue or grey smoke','Check engine light for low boost'],check:['Listen for a hiss or whistle under acceleration: a split intercooler hose is common and cheap','Feel the boost hoses for oil or cracks','Scan for boost codes such as P0299'],notIt:'If power is fine and there is no smoke or noise, the turbo is probably healthy.',parts:['intercooler hose','turbocharger','boost pressure sensor'],diy:'Medium',cost:'$$',tags:['d_power','n_hiss','s_blue','l_cel']});
wp({id:'dpf-generic',t:'Blocked diesel particulate filter (DPF)',sys:'Exhaust',y:[2009,2030],yn:'Modern diesels',sev:2,signs:['DPF warning light','Loss of power or limp mode','Fan keeps running after the engine is off'],check:['Mostly short trips in town? The filter cannot clean itself','Drive at a steady highway speed for 20 to 30 minutes and see if the light goes off','Ask a garage to read the soot level with a scanner'],notIt:'If the light never clears even after a long drive, the DPF pressure sensor may be faulty.',parts:['DPF cleaning','DPF pressure sensor'],diy:'Medium',cost:'$$',tags:['l_dpf','d_power','s_black']});
wp({id:'diesel-injector',t:'Diesel injector wear or leaking seals',sys:'Engine',y:[2000,2030],yn:'Diesel engines',sev:2,signs:['Rough or knocking idle when cold','Black smoke','Diesel smell under the bonnet','Higher fuel use'],check:['Look at the base of each injector for black carbon crust: a sign of a leaking seal','Ask a garage to read the injector correction values with a scanner'],notIt:'A knock that is the same hot and cold and grows with revs is more likely bottom-end.',parts:['injector copper washer seal','diesel injector'],diy:'Pro',cost:'$$$',tags:['d_misfire','s_black','sm_fuel','d_power']});
wp({id:'oil-leaks-gaskets',t:'Oil leaks from engine gaskets',sys:'Engine',y:[2000,2030],yn:'Common with age, especially on European engines',sev:1,signs:['Burning oil smell after driving','Oil spots under the car','Oil level dropping slowly'],check:['Engine cold: look around the valve cover edges, the oil filter housing and the sump for wet oil','Put cardboard under the engine overnight to see where it drips'],notIt:'A dry engine with a dropping oil level is burning oil, not leaking it.',parts:['valve cover gasket','oil filter housing gasket','sump gasket'],diy:'Medium',cost:'$$',tags:['k_oil','sm_burn_oil','d_oilburn']});
wp({id:'brake-wear',t:'Worn brake pads and discs',sys:'Brakes',y:[2000,2030],yn:'All cars',sev:2,signs:['Squeal or grinding when braking','Steering wheel shakes when braking','Brake warning light on some cars'],check:['Look through the wheel at the pad: less than 3 mm of material means replace','Run a finger on the disc edge: a big lip means the disc is worn'],notIt:'A squeal only on the first stop of a wet morning is normal surface rust.',parts:['brake pads','brake discs','brake wear sensor'],diy:'Medium',cost:'$$',tags:['n_grind_brake','d_vib_brake','l_abs']});
wp({id:'battery-12v',t:'Weak 12V battery',sys:'Electrical',y:[2000,2030],yn:'All cars, more often with start-stop and mild hybrid systems',sev:1,signs:['Slow cranking','Start-stop stops working','Random electrical warnings'],check:['Get a free battery load test at a parts shop','Batteries usually last 3 to 5 years'],notIt:'If the battery tests fine but keeps going flat, look for something draining it while parked.',parts:['car battery','AGM battery'],diy:'Easy',cost:'$$',tags:['st_slow','st_click','e_batt_drain']});
const MODELS = [
{id:'toyota-corolla',make:'Toyota',model:'Corolla',from:2007,to:2019,aka:['altis','corolla altis'],wps:[ 'toyota-oil','water-pump',
 wp({id:'corolla-cvt',t:'CVT judder at low speed',sys:'Gearbox',y:[2014,2019],yn:'CVT models',sev:2,signs:['Shudder between 20 and 40 km/h','Delay pulling away','Faint whine'],check:['Accelerate gently from a stop to 40 km/h and feel for shudder','Scan for gearbox codes','Ask when the CVT fluid was last changed'],notIt:'Shudder only when braking points to brake discs.',parts:['Toyota CVT fluid FE','CVT filter'],diy:'Pro',cost:'$$',tags:['d_judder','n_whine_speed']}),
 'ign-coil','engine-mount']},
{id:'toyota-camry',make:'Toyota',model:'Camry',from:2007,to:2017,aka:['aurion'],wps:['toyota-oil',
 wp({id:'camry-vvt-line',t:'VVT-i oil line leak (3.5 V6)',sys:'Engine',y:[2007,2010],yn:'2GR-FE V6 with rubber oil line',sev:3,signs:['Oil spray under the engine','Sudden oil loss','Oil pressure light'],check:['Look at the back of the engine for the oil cooler line with a rubber section. Wet oil there is the sign','Check if the line has been replaced with the all-metal version'],notIt:'If the line is all metal and dry, look at the valve cover gaskets.',parts:['VVT-i oil cooler line'],diy:'Medium',cost:'$$',tags:['k_oil','l_oil']}),
 wp({id:'camry-tc',t:'Torque converter shudder',sys:'Gearbox',y:[2012,2014],yn:'2.5 four-cylinder automatic',sev:2,signs:['Shudder like driving over rumble strips at 40-70 km/h','Happens on light throttle'],check:['Cruise at 50-70 km/h with light throttle: shudder that goes away when you press harder points to the torque converter','Ask a Toyota dealer about software updates for this'],notIt:'Vibration that grows with speed at all throttle positions is likely wheel balance.',parts:['torque converter','ATF WS fluid'],diy:'Pro',cost:'$$$',tags:['d_judder','d_vib_speed']}),
 wp({id:'camry-dash',t:'Sticky or melting dashboard',sys:'Interior',y:[2007,2011],yn:'Hot climates',sev:1,signs:['Shiny, sticky dash surface','Strong glare on the windscreen'],check:['Touch the dash top: tacky or soft means it is breaking down'],notIt:'',parts:['dashboard panel','dash cover'],diy:'Pro',cost:'$$',tags:[]}),
 'water-pump']},
{id:'honda-civic',make:'Honda',model:'Civic',from:2006,to:2015,aka:['civic type r','type r'],wps:[
 wp({id:'civic-block',t:'Engine block crack (1.8 R18)',sys:'Engine',y:[2006,2009],yn:'1.8 R18 engine',sev:3,signs:['Coolant disappears with no visible leak','Coolant crust on the engine block','Overheating'],check:['Engine cold: look for coolant crust on the block below the exhaust manifold','Have the cooling system pressure tested','Ask a Honda dealer. Many were covered by an extended warranty'],notIt:'If the crust is at a hose or the radiator, fix that part instead.',parts:['engine block (short block)'],diy:'Pro',cost:'$$$',tags:['k_coolant','l_temp']}),
 wp({id:'civic-camber',t:'Rear tyre inner-edge wear',sys:'Suspension',y:[2006,2011],yn:'',sev:1,signs:['Rear tyres worn on the inside edge','Slight wander'],check:['Run your hand over the rear tyre: inner edge much more worn than outer','Ask for an alignment printout. Rear camber out of range'],notIt:'Even wear across the tyre rules this out.',parts:['rear upper control arm'],diy:'Medium',cost:'$$',tags:['d_pull']}),
 wp({id:'civic-ac',t:'AC compressor clutch failure',sys:'AC',y:[2006,2015],yn:'',sev:2,signs:['AC blows warm, especially when hot','Clicking from the compressor'],check:['Engine on, AC on max: watch the front plate of the compressor. If it does not spin, the clutch is not engaging','Check the AC clutch relay and fuse first (cheap)','Measure the clutch air gap'],notIt:'If the clutch spins but air is still warm, check refrigerant level for a leak.',parts:['AC compressor clutch relay','AC compressor clutch','AC compressor'],diy:'Medium',cost:'$$',tags:['d_ac']}),
 'engine-mount']},
{id:'honda-accord',make:'Honda',model:'Accord',from:2008,to:2012,wps:[
 wp({id:'accord-vtc',t:'VTC actuator rattle on cold start (2.4)',sys:'Engine',y:[2008,2012],yn:'2.4 K24 engine',sev:2,signs:['1-2 second grinding rattle on cold start after sitting overnight'],check:['Leave the car 8+ hours, start it with the bonnet open and listen at the top front of the engine'],notIt:'A rattle that lasts longer or happens warm may be the timing chain tensioner.',parts:['VTC actuator'],diy:'Medium',cost:'$$',tags:['n_cold_rattle']}),
 wp({id:'accord-vcm',t:'Oil consumption and misfires (V6 with VCM)',sys:'Engine',y:[2008,2012],yn:'3.5 V6 with cylinder deactivation',sev:2,signs:['Oil level dropping','Misfire codes','Fouled rear-bank spark plugs'],check:['Track the oil level over 1,000 km','Pull the rear spark plugs and look for oil fouling','Scan for P0300-P0306'],notIt:'Steady oil level rules this out.',parts:['spark plugs','piston rings'],diy:'Pro',cost:'$$$',tags:['d_oilburn','d_misfire','l_cel']}),
 wp({id:'accord-rear-brakes',t:'Rear brakes wearing out fast',sys:'Brakes',y:[2008,2010],yn:'',sev:1,signs:['Squeal from the rear','Rear pads thin before fronts'],check:['Look through the rear wheel at the pad thickness. Under 3 mm needs replacing'],notIt:'',parts:['rear brake pads','rear brake discs'],diy:'Easy',cost:'$',tags:['n_grind_brake']}),
 wp({id:'accord-ps',t:'Power steering whine or leak',sys:'Steering',y:[2008,2012],yn:'',sev:1,signs:['Whine when turning, worse when cold','Fluid level dropping'],check:['Check the fluid level and look for wetness at the pump inlet hose','Whine that goes away when warm often means air getting in at the inlet O-ring'],notIt:'',parts:['power steering pump inlet O-ring','power steering fluid','power steering pump'],diy:'Easy',cost:'$',tags:['n_whine_turn']})]},
{id:'hyundai-elantra',make:'Hyundai',model:'Elantra',from:2011,to:2016,aka:['avante','i35'],wps:['mdps-coupler',
 wp({id:'elantra-nu',t:'Engine knock / piston slap (1.8 Nu)',sys:'Engine',y:[2011,2013],yn:'1.8 Nu engine',sev:3,signs:['Ticking or knocking that rises with revs','Oil consumption'],check:['Listen cold and warm','Check the oil level','Ask a Hyundai dealer to check the VIN for engine campaigns'],notIt:'Ticking that stays the same at all revs is often normal injector noise.',parts:['short block engine','engine oil and filter'],diy:'Pro',cost:'$$$',tags:['n_knock','d_oilburn']}),
 'ign-coil','engine-mount']},
{id:'hyundai-tucson',make:'Hyundai',model:'Tucson / ix35',from:2010,to:2021,wps:['theta2-bearing','mdps-coupler',
 wp({id:'tucson-dct',t:'Dual-clutch gearbox hesitation (1.6 turbo)',sys:'Gearbox',y:[2016,2018],yn:'1.6 T-GDI with 7-speed DCT',sev:2,signs:['Hesitation pulling away','Shudder at low speed','Car rolls back on hills'],check:['Pull away gently on a slight hill and feel for slipping or shudder','Ask a dealer for gearbox software updates'],notIt:'',parts:['DCT clutch kit','TCM software update'],diy:'Pro',cost:'$$$',tags:['d_judder','d_shift']}),
 'ign-coil']},
{id:'kia-sportage',make:'Kia',model:'Sportage',from:2010,to:2021,aka:['sportage'],wps:['theta2-bearing','mdps-coupler','engine-mount','ign-coil']},
{id:'nissan-sunny',make:'Nissan',model:'Sunny / Versa / Almera',from:2011,to:2019,aka:['versa','almera'],wps:['jatco-cvt','ign-coil',
 wp({id:'sunny-strut',t:'Front strut mount and control arm bush wear',sys:'Suspension',y:[2011,2019],yn:'',sev:1,signs:['Knock over bumps from the front','Creak when turning the wheel'],check:['Push down hard on each front corner and listen','With the car lifted, lever the control arm and look for bush movement'],notIt:'',parts:['front strut mount','front lower control arm bushing'],diy:'Medium',cost:'$',tags:['n_clunk_bump']}),
 'engine-mount']},
{id:'nissan-qashqai',make:'Nissan',model:'Qashqai / Rogue',from:2014,to:2020,wps:['jatco-cvt',
 wp({id:'qashqai-cond',t:'AC condenser punctured by stones',sys:'AC',y:[2014,2020],yn:'',sev:1,signs:['AC suddenly stops cooling','Oily mark on the condenser'],check:['Look through the lower grille with a torch for dents, holes or oily stains on the condenser'],notIt:'',parts:['AC condenser','grille protection mesh'],diy:'Medium',cost:'$$',tags:['d_ac']}),
 wp({id:'qashqai-12',t:'Oil consumption / timing chain (1.2 DIG-T)',sys:'Engine',y:[2014,2016],yn:'1.2 DIG-T petrol',sev:2,signs:['Oil level dropping','Rattle on start-up'],check:['Track the oil level','Listen at cold start'],notIt:'',parts:['timing chain kit','piston rings'],diy:'Pro',cost:'$$$',tags:['d_oilburn','n_cold_rattle']})]},
{id:'vw-golf',make:'Volkswagen',model:'Golf (Mk6/Mk7)',from:2009,to:2020,aka:['gti','golf r','golf gti','mk7','mk6'],wps:[
 wp({id:'golf-dq200',t:'DSG 7-speed (DQ200) judder',sys:'Gearbox',y:[2009,2020],yn:'7-speed dry-clutch DSG',sev:3,signs:['Jerky or juddery at low speed','Clunks between gears','Flashing gear display / gearbox warning'],check:['Drive in slow traffic: judder pulling away from 1st or 2nd is the clutch','Scan the mechatronic unit for codes'],notIt:'',parts:['DQ200 clutch kit','DSG mechatronic unit'],diy:'Pro',cost:'$$$',tags:['d_judder','d_shift','l_trans']}),
 wp(Object.assign({},WP['timing-chain'],{id:'golf-chain',t:'Timing chain stretch (1.2/1.4 TSI)',y:[2008,2012],yn:'EA111 1.2 / 1.4 TSI'})),
 wp({id:'golf-pump',t:'Water pump / thermostat housing leak',sys:'Cooling',y:[2013,2020],yn:'1.8 / 2.0 TSI and 1.4 TSI',sev:2,signs:['Coolant smell','Pink crust under the intake side','Low coolant warning'],check:['With a torch, look under the intake manifold at the back of the engine for pink crust','Check if the coolant level drops over a week'],notIt:'',parts:['water pump and thermostat housing assembly','G13 coolant'],diy:'Medium',cost:'$$',tags:['k_coolant','l_temp']}),
 wp({id:'golf-carbon',t:'Carbon build-up on intake valves',sys:'Engine',y:[2009,2020],yn:'Direct-injection petrol engines (TSI, THP) over 100,000 km',sev:1,signs:['Rough cold idle','Misfires','Loss of power'],check:['Scan misfire counts per cylinder','A borescope through the intake port shows the valves'],notIt:'',parts:['walnut blasting service','intake manifold gaskets'],diy:'Pro',cost:'$$',tags:['d_misfire','d_power']}),
 'pcv-sep']},
{id:'ford-focus',make:'Ford',model:'Focus / Fiesta',from:2011,to:2018,aka:['fiesta','st','focus st'],wps:[
 wp({id:'focus-dps6',t:'PowerShift gearbox shudder',sys:'Gearbox',y:[2011,2018],yn:'6-speed PowerShift automatic',sev:3,signs:['Shudder pulling away','Hesitation','Clunk','Transmission malfunction message'],check:['Pull away gently from a stop and feel for shudder','Scan gearbox codes'],notIt:'',parts:['PowerShift clutch kit','input shaft seals'],diy:'Pro',cost:'$$$',tags:['d_judder','d_shift','l_trans']}),
 wp({id:'focus-tcm',t:'Transmission control module failure',sys:'Gearbox',y:[2011,2016],yn:'PowerShift models',sev:2,signs:['Car stuck in neutral','Will not start','Limp mode'],check:['Scan for U0101 or P0700','Ask a Ford dealer to check the VIN for the TCM warranty extension'],notIt:'',parts:['transmission control module (TCM)'],diy:'Medium',cost:'$$',tags:['l_trans','st_crank']}),
 wp({id:'focus-ecoboost',t:'Coolant leak / overheating (1.0 EcoBoost)',sys:'Cooling',y:[2012,2018],yn:'1.0 EcoBoost',sev:3,signs:['Coolant dropping','Overheating warning','Split hose'],check:['Inspect coolant hoses, especially at the expansion tank, for splits','Have the system pressure tested'],notIt:'',parts:['coolant hose','coolant expansion tank'],diy:'Medium',cost:'$$',tags:['k_coolant','l_temp']}),
 wp({id:'focus-latch',t:'Door latch failure',sys:'Body',y:[2011,2018],yn:'',sev:2,signs:['Door will not latch','Door ajar light on','Door bounces back open'],check:['Close the door and check the door ajar light'],notIt:'',parts:['door latch actuator'],diy:'Medium',cost:'$$',tags:[]})]},
{id:'chevrolet-cruze',make:'Chevrolet',model:'Cruze',from:2011,to:2016,aka:['cruze'],wps:[
 wp(Object.assign({},WP['pcv-sep'],{id:'cruze-pcv',t:'PCV valve in the valve cover (1.4 turbo)',y:[2011,2016],yn:'1.4 turbo',parts:['valve cover with integrated PCV']})),
 wp({id:'cruze-coolant',t:'Coolant leaks (thermostat housing / reservoir)',sys:'Cooling',y:[2011,2016],yn:'',sev:2,signs:['Sweet smell','Coolant crust near the thermostat housing','Low coolant message'],check:['Look for crust around the thermostat housing and water outlet','Check the reservoir for cracks and the cap seal'],notIt:'',parts:['thermostat housing','water outlet','coolant reservoir','coolant reservoir cap'],diy:'Easy',cost:'$',tags:['k_coolant','l_temp']}),
 wp({id:'cruze-oilcooler',t:'Oil cooler gasket leak',sys:'Engine',y:[2011,2016],yn:'1.4 turbo and 1.8',sev:2,signs:['Oil leak at the front/side of the engine','Oil in coolant (rare)'],check:['Look for oil around the oil cooler housing near the oil filter'],notIt:'',parts:['oil cooler gasket','oil cooler housing'],diy:'Medium',cost:'$$',tags:['k_oil']})]},
{id:'mercedes-c',make:'Mercedes-Benz',model:'C-Class (W204)',from:2007,to:2014,aka:['c180','c200','c220','c250','c300','c350','c63','c 63','amg c','w204','c class','cclass'],wps:[
 wp({id:'w204-esl',t:'Electronic steering lock failure',sys:'Electrical',y:[2007,2014],yn:'',sev:3,signs:['Key will not turn','Car will not start','Beeping from the dash'],check:['Turn the key and listen for the lock motor whir near the steering column. Silence means a failed lock'],notIt:'',parts:['electronic steering lock ELV'],diy:'Medium',cost:'$$$',tags:['st_key']}),
 wp(Object.assign({},WP['timing-chain'],{id:'w204-cam',t:'Camshaft adjuster rattle (1.8 Kompressor)',y:[2007,2009],yn:'M271 engine',parts:['camshaft adjuster','timing chain kit']})),
 wp({id:'w204-balance',t:'Balance shaft gear wear (V6)',sys:'Engine',y:[2005,2008],yn:'M272 V6',sev:3,signs:['Check engine light (P0016/P0017)','Rough running'],check:['Scan codes and check the engine serial number for the affected range'],notIt:'',parts:['balance shaft','timing chain kit'],diy:'Pro',cost:'$$$',tags:['l_cel']}),
 'engine-mount']},
{id:'bmw-3',make:'BMW',model:'3 Series (E90/F30)',from:2005,to:2019,aka:['316i','318i','320i','320d','325i','328i','330i','335i','340i','m3','e90','e92','f30','3 series','318d','320e','325d','330d','330e','335d','m340i'],wps:[
 wp({id:'bmw-ofhg',t:'Oil filter housing / valve cover gasket leak',sys:'Engine',y:[2005,2019],yn:'N52, N20, N55 petrol',sev:2,signs:['Burning oil smell','Oil on the side of the engine','Oil on the drive belt'],check:['Look around the oil filter housing and valve cover edges for wet oil'],notIt:'',parts:['oil filter housing gasket','valve cover gasket'],diy:'Medium',cost:'$$',tags:['k_oil']}),
 wp({id:'bmw-pump',t:'Electric water pump failure',sys:'Cooling',y:[2005,2016],yn:'N52, N54, N55, N20',sev:3,signs:['Sudden overheating warning','Fans running hard','Limp mode'],check:['Scan for water pump codes','Turn ignition on and listen for the pump running'],notIt:'',parts:['electric water pump','thermostat'],diy:'Medium',cost:'$$$',tags:['l_temp']}),
 wp(Object.assign({},WP['timing-chain'],{id:'bmw-n20',t:'Timing chain guide failure (N20 / N47)',y:[2007,2015],yn:'N20 petrol and N47 diesel',parts:['timing chain kit with updated guides']})),
 wp({id:'bmw-tank',t:'Cracked coolant expansion tank',sys:'Cooling',y:[2005,2019],yn:'',sev:1,signs:['Coolant smell','Low coolant warning'],check:['Look at the tank seams and neck for cracks and crust'],notIt:'',parts:['coolant expansion tank'],diy:'Easy',cost:'$',tags:['k_coolant']})]},
{id:'toyota-hilux',make:'Toyota',model:'Hilux',from:2005,to:2022,aka:['revo','vigo'],wps:[
 wp({id:'hilux-dpf',t:'DPF clogging (2.4 / 2.8 GD)',sys:'Exhaust',y:[2016,2020],yn:'GD diesel engines',sev:2,signs:['DPF warning light','White smoke','Loss of power','Frequent regenerations'],check:['Drive at highway speed for 20 minutes and see if the light clears','Scan the soot load'],notIt:'',parts:['DPF cleaning','exhaust pressure sensor'],diy:'Pro',cost:'$$',tags:['l_dpf','s_white','d_power']}),
 wp({id:'hilux-inj',t:'Injector seal leak (D-4D)',sys:'Engine',y:[2005,2015],yn:'1KD / 2KD diesel',sev:2,signs:['Puffing/ticking noise at the injectors','Exhaust smell in cabin','Black smoke'],check:['Listen at the injectors for puffing','Look for black carbon tar around the injector bases'],notIt:'',parts:['injector copper washers','injector seals','diesel injectors'],diy:'Medium',cost:'$$',tags:['n_tick','s_black']}),
 wp({id:'hilux-leaf',t:'Rear leaf spring sag',sys:'Suspension',y:[2005,2022],yn:'',sev:1,signs:['Rear sits low','Bottoms out under load'],check:['Measure ride height at both sides'],notIt:'',parts:['rear leaf springs'],diy:'Medium',cost:'$$',tags:['n_clunk_bump']})]},
{id:'peugeot',make:'Peugeot',model:'301 / 308 / 208',from:2007,to:2016,aka:['308','301','208'],wps:[
 wp(Object.assign({},WP['timing-chain'],{id:'pug-chain',t:'Timing chain stretch (1.6 VTi / THP)',y:[2007,2013],yn:'1.6 VTi / THP petrol',parts:['timing chain kit']})),
 wp({id:'pug-al4',t:'AL4 automatic gearbox faults',sys:'Gearbox',y:[2000,2013],yn:'4-speed AL4 automatic',sev:2,signs:['Harsh shifts','Limp mode with flashing S/snowflake','Slipping'],check:['Scan for gearbox codes','Ask when the ATF was last changed'],notIt:'',parts:['AL4 EPDE pressure solenoid','AL4 sequence solenoid','ATF'],diy:'Medium',cost:'$$',tags:['d_shift','l_trans']}),
 wp({id:'pug-thermo',t:'Thermostat housing coolant leak',sys:'Cooling',y:[2007,2016],yn:'',sev:2,signs:['Coolant leak at the housing','Overheating'],check:['Look for crust around the thermostat housing'],notIt:'',parts:['thermostat housing'],diy:'Medium',cost:'$$',tags:['k_coolant','l_temp']})]},
{id:'ford-f150',make:'Ford',model:'F-150',from:2004,to:2017,wps:[
 wp(Object.assign({},WP['timing-chain'],{id:'f150-chain',t:'Timing chain stretch (3.5 EcoBoost)',y:[2011,2017],yn:'3.5 EcoBoost',parts:['timing chain kit','cam phasers']})),
 wp({id:'f150-ic',t:'Intercooler condensation stumble',sys:'Engine',y:[2011,2013],yn:'3.5 EcoBoost',sev:2,signs:['Stumble or shudder under hard acceleration in humid weather','Misfire codes'],check:['Accelerate hard after cruising in humid weather'],notIt:'',parts:['intercooler','air deflector'],diy:'Medium',cost:'$$',tags:['d_misfire','d_power']}),
 wp({id:'f150-iwe',t:'4x4 front hub (IWE) grinding',sys:'Drivetrain',y:[2009,2017],yn:'4x4 models',sev:1,signs:['Grinding from the front in 2WD'],check:['Listen for grinding in 2WD that stops in 4WD'],notIt:'',parts:['IWE solenoid','vacuum check valve','vacuum lines'],diy:'Easy',cost:'$',tags:['n_whine_speed']}),
 wp({id:'f150-phaser',t:'Cam phaser knock (5.4 V8)',sys:'Engine',y:[2004,2010],yn:'5.4 Triton V8',sev:2,signs:['Ticking or knocking at idle'],check:['Listen at warm idle'],notIt:'',parts:['cam phasers','VCT solenoids'],diy:'Pro',cost:'$$$',tags:['n_tick','n_knock']})]},
{id:'toyota-prado',make:'Toyota',model:'Land Cruiser Prado',from:2009,to:2022,aka:['prado','lc150'],wps:[
 wp({id:'prado-injector',t:'Diesel injector failure (3.0 D-4D)',sys:'Engine',y:[2009,2015],yn:'1KD-FTV 3.0 turbo diesel',sev:3,signs:['Rough, knocking idle when cold','White or black smoke','Loss of power and higher fuel use','Check engine light'],check:['Listen at cold idle: a harsh diesel knock that smooths out when warm points to injectors','Ask a garage to read injector correction (balance) values with a scanner','Look for black carbon around the injectors under the engine cover: a sign of leaking seals'],notIt:'A knock that stays the same hot and cold and gets faster with revs is more likely bottom-end, not injectors.',parts:['diesel injector','injector copper washer seal','injector return line'],diy:'Pro',cost:'$$$',tags:['d_misfire','s_black','s_white','l_cel','d_power']}),
 'water-pump','engine-mount','front-bushes']},
{id:'toyota-prius',make:'Toyota',model:'Prius',from:2010,to:2015,aka:['prius hybrid'],wps:[
 wp({id:'prius-egr',t:'Clogged EGR system and head gasket failure',sys:'Engine',y:[2010,2015],yn:'1.8 hybrid (2ZR-FXE)',sev:3,signs:['Engine shakes or misfires, often on start-up','Coolant level dropping','Check engine light with misfire codes'],check:['Scan for P0300 to P0304 misfire codes','Check the coolant level when cold: losing coolant with no outside leak points to the head gasket','Ask a garage to inspect the EGR cooler and intake for carbon build-up'],notIt:'A single-cylinder misfire that moves when you swap coils is just a coil.',parts:['EGR valve','EGR cooler','head gasket set','intake manifold gasket'],diy:'Pro',cost:'$$$',tags:['d_misfire','k_coolant','l_cel','l_cel_flash']}),
 wp({id:'prius-battery',t:'Hybrid battery wearing out',sys:'Hybrid',y:[2010,2015],yn:'High mileage hybrids',sev:2,signs:['Worse fuel economy','Battery gauge swings quickly between full and empty','Red triangle warning on the dash'],check:['Watch the battery bars on the display: big jumps up and down in normal driving mean weak cells','Check the hybrid battery cooling fan intake under the rear seat for dust','Ask a hybrid specialist to read individual block voltages'],notIt:'If only the 12V warning shows and the car will not start, the small 12V battery is the problem, not the hybrid pack.',parts:['hybrid battery pack','hybrid battery cooling fan'],diy:'Pro',cost:'$$$',tags:['d_power','l_cel']}),
 'water-pump']},
{id:'toyota-innova',make:'Toyota',model:'Innova',from:2005,to:2015,aka:['kijang'],wps:['water-pump','engine-mount','front-bushes','timing-belt']},
{id:'honda-city',make:'Honda',model:'City',from:2009,to:2019,aka:['honda city'],wps:[
 wp({id:'city-ac',t:'AC compressor or clutch failure',sys:'AC',y:[2009,2019],yn:'',sev:2,signs:['AC blows warm, mostly in traffic or hot weather','Clicking when the AC is switched on'],check:['Engine on, AC on max: the front plate of the compressor should spin. If it does not, the clutch is not engaging','Check the AC clutch relay and fuse first, they are cheap'],notIt:'If the compressor spins but air is still warm, the gas may be low from a leak.',parts:['AC compressor','AC compressor clutch','AC clutch relay'],diy:'Pro',cost:'$$',tags:['d_ac']}),
 'ign-coil','engine-mount','front-bushes']},
{id:'honda-jazz',make:'Honda',model:'Jazz / Fit',from:2008,to:2020,aka:['fit'],wps:['ign-coil','engine-mount','front-bushes','city-ac']},
{id:'kia-rio',make:'Kia',model:'Rio',from:2011,to:2017,aka:['pride'],wps:['ign-coil','engine-mount','front-bushes','mdps-coupler']},
{id:'kia-picanto',make:'Kia',model:'Picanto',from:2011,to:2017,aka:['morning'],wps:['engine-mount','ign-coil','front-bushes']},
{id:'hyundai-i10',make:'Hyundai',model:'i10 / Grand i10',from:2013,to:2019,aka:['grand i10'],wps:['engine-mount','ign-coil','front-bushes']},
{id:'suzuki-swift',make:'Suzuki',model:'Swift',from:2010,to:2017,aka:['swift'],wps:['ign-coil','engine-mount','front-bushes','water-pump']},
{id:'nissan-juke',make:'Nissan',model:'Juke',from:2010,to:2019,aka:['juke'],wps:['jatco-cvt','timing-chain','ign-coil','engine-mount']},
{id:'nissan-altima',make:'Nissan',model:'Altima',from:2013,to:2018,aka:['teana'],wps:['jatco-cvt','ign-coil','engine-mount','front-bushes']},
{id:'mitsubishi-outlander',make:'Mitsubishi',model:'Outlander',from:2013,to:2020,aka:['outlander'],wps:['jatco-cvt','ign-coil','engine-mount','front-bushes']},
{id:'mitsubishi-mirage',make:'Mitsubishi',model:'Mirage / Attrage',from:2013,to:2020,aka:['attrage','space star'],wps:['jatco-cvt','engine-mount','ign-coil']},
{id:'chevrolet-captiva',make:'Chevrolet',model:'Captiva',from:2007,to:2018,aka:['captiva'],wps:['timing-chain','water-pump','engine-mount','front-bushes']},
{id:'ford-ranger',make:'Ford',model:'Ranger',from:2012,to:2022,aka:['ranger','bt-50'],wps:[
 wp({id:'ranger-dpf',t:'Blocked diesel particulate filter (DPF)',sys:'Exhaust',y:[2016,2022],yn:'2.2 and 3.2 TDCi diesels with a DPF',sev:2,signs:['DPF warning light','Loss of power or limp mode','Fan keeps running after the engine is off'],check:['Most of your driving is short trips in town? The filter never gets hot enough to clean itself','Drive at a steady highway speed for 20 to 30 minutes and see if the light goes off','Ask a garage to read the DPF soot load with a scanner'],notIt:'If the light never clears even after a long drive, a faulty DPF pressure sensor can give false readings.',parts:['DPF cleaning','DPF pressure sensor'],diy:'Medium',cost:'$$',tags:['l_dpf','d_power','s_black']}),
 'engine-mount','front-bushes','water-pump']},
{id:'vw-polo',make:'Volkswagen',model:'Polo',from:2009,to:2017,aka:['polo'],wps:[
 wp({id:'vw-dq200',t:'7-speed DSG judder or clutch wear (DQ200)',sys:'Gearbox',y:[2009,2017],yn:'Dry-clutch 7-speed DSG',sev:2,signs:['Shudder pulling away from a stop','Jerky shifts in low gears','Flashing gear indicator or limp mode'],check:['Pull away gently from a stop: a judder in first or reverse points to the clutch pack','Scan the gearbox for mechatronic codes','Ask a VW specialist to run a clutch adaptation, it sometimes fixes mild judder'],notIt:'A clunk only over bumps is engine mounts, not the gearbox.',parts:['DSG dual clutch kit','DSG mechatronic unit'],diy:'Pro',cost:'$$$',tags:['d_judder','d_shift','l_trans']}),
 'timing-chain','pcv-sep','water-pump']},
{id:'vw-tiguan',make:'Volkswagen',model:'Tiguan',from:2008,to:2016,aka:['tiguan'],wps:['timing-chain',
 wp({id:'ea888-oil',t:'High oil consumption (piston rings)',sys:'Engine',y:[2008,2013],yn:'Early 1.8 and 2.0 TSI (EA888 Gen 1 and 2)',sev:2,signs:['Needs about a litre of oil every 1,000 to 2,000 km','Blue smoke on start-up','Oil light comes on between services'],check:['Top up to the full mark, note the mileage, and check again after 1,000 km','Look at the spark plugs for oil fouling','Ask a garage for a compression and leak-down test'],notIt:'If the oil level stays steady between changes, the engine is not burning oil. Look for leaks underneath instead.',parts:['piston and ring set','PCV valve','engine oil'],diy:'Pro',cost:'$$$',tags:['d_oilburn','s_blue','l_oil']}),
 'pcv-sep','water-pump']},
{id:'audi-a4',make:'Audi',model:'A4 (B8)',from:2008,to:2015,aka:['a4','b8','s4','a4 avant','allroad'],wps:['ea888-oil','timing-chain','pcv-sep','water-pump']},
{id:'mazda-cx5',make:'Mazda',model:'CX-5',from:2012,to:2017,aka:['cx5'],wps:['ign-coil','engine-mount','front-bushes']},
{id:'jeep-grand-cherokee',make:'Jeep',model:'Grand Cherokee (WK2)',from:2011,to:2021,aka:['grand cherokee','wk2'],wps:[
 wp({id:'jeep-oil-housing',t:'Oil filter housing and cooler leak (3.6 V6)',sys:'Engine',y:[2011,2017],yn:'3.6 Pentastar V6',sev:2,signs:['Oil smell when hot','Oil dripping at the back of the engine or onto the gearbox','Low oil between changes'],check:['Look down at the top of the engine between the cylinder heads: wet oil around the plastic filter housing is the sign','Check under the car for drips at the back of the engine'],notIt:'Oil on the front of the engine is more likely a valve cover or crank seal.',parts:['oil filter housing','oil cooler gasket'],diy:'Medium',cost:'$$',tags:['k_oil','d_oilburn']}),
 wp({id:'jeep-tipm',t:'TIPM power module faults',sys:'Electrical',y:[2011,2013],yn:'',sev:2,signs:['Car cranks but will not start, or starts and dies','Horn, wipers or lights switching on by themselves','Fuel pump not priming'],check:['Listen for the fuel pump hum when you switch the ignition on. No hum suggests the TIPM fuel pump relay','Random electrical faults that come and go point to the TIPM'],notIt:'A slow crank with dim lights is a weak battery, not the TIPM.',parts:['TIPM totally integrated power module','fuel pump relay'],diy:'Medium',cost:'$$',tags:['st_crank','st_click']}),
 'engine-mount']},
{id:'opel-astra',make:'Opel / Vauxhall',model:'Astra J',from:2010,to:2015,aka:['astra','vauxhall astra'],wps:['pcv-sep','water-pump','ign-coil','front-bushes']},
{id:'toyota-lc200',make:'Toyota',model:'Land Cruiser 200',from:2008,to:2021,aka:['lc200','land cruiser v8'],wps:['water-pump','engine-mount','front-bushes',
 wp({id:'lc200-diesel-oil',t:'Oil use and blow-by (4.5 V8 diesel)',sys:'Engine',y:[2008,2015],yn:'1VD-FTV 4.5 twin-turbo diesel',sev:2,signs:['Needs topping up with oil between services','Oil around the turbos or in the intake pipes','Blue-grey smoke when accelerating'],check:['Top up to full, note the mileage, and check again after 1,000 km','Look inside the intercooler pipes for oil','Ask a garage for a blow-by and compression test'],notIt:'A steady oil level between changes rules this out.',parts:['turbocharger','piston ring set','PCV valve'],diy:'Pro',cost:'$$$',tags:['d_oilburn','s_blue','d_power']})]},
{id:'toyota-chr',make:'Toyota',model:'C-HR',from:2017,to:2023,aka:['chr','c hr'],wps:['ign-coil','engine-mount','front-bushes']},
{id:'toyota-highlander',make:'Toyota',model:'Highlander / Kluger',from:2008,to:2019,aka:['kluger'],wps:['water-pump','engine-mount','ign-coil','front-bushes']},
{id:'lexus-rx',make:'Lexus',model:'RX',from:2009,to:2015,aka:['rx350','rx 350'],wps:['water-pump','camry-vvt-line','engine-mount','ign-coil']},
{id:'honda-hrv',make:'Honda',model:'HR-V / Vezel',from:2015,to:2021,aka:['vezel','hrv'],wps:['city-ac','ign-coil','engine-mount','front-bushes']},
{id:'hyundai-creta',make:'Hyundai',model:'Creta / ix25',from:2015,to:2022,aka:['ix25'],wps:['ign-coil','engine-mount','front-bushes','mdps-coupler']},
{id:'kia-seltos',make:'Kia',model:'Seltos',from:2019,to:2024,aka:['seltos'],wps:['ign-coil','engine-mount','front-bushes']},
{id:'nissan-patrol',make:'Nissan',model:'Patrol (Y62)',from:2010,to:2023,aka:['patrol','armada'],wps:['water-pump','engine-mount','front-bushes','ign-coil']},
{id:'mitsubishi-pajero',make:'Mitsubishi',model:'Pajero / Montero',from:2007,to:2021,aka:['montero','shogun'],wps:[
 wp({id:'pajero-injector-seal',t:'Leaking injector seals ("black death")',sys:'Engine',y:[2007,2021],yn:'3.2 DI-D diesel',sev:2,signs:['Diesel smell and ticking or chuffing from the top of the engine','Black tar-like crust around the injectors','Rough idle when cold'],check:['Remove the engine cover and look at the base of each injector: black sticky carbon means a leaking seal','Listen near the injectors at idle for a puffing sound'],notIt:'A dry, clean injector area rules it out.',parts:['injector copper washer seal','injector hold-down bolt','diesel injector'],diy:'Medium',cost:'$$',tags:['d_misfire','sm_fuel','s_black']}),
 'water-pump','engine-mount','front-bushes']},
{id:'ford-explorer',make:'Ford',model:'Explorer',from:2011,to:2019,aka:['explorer'],wps:[
 wp({id:'explorer-wp',t:'Internal water pump failure (3.5 V6)',sys:'Cooling',y:[2011,2019],yn:'3.5 V6 with the water pump inside the engine',sev:3,signs:['Coolant level dropping with no outside leak','Sweet smell or steam from the engine bay','Milky or brown sludge on the oil cap'],check:['Check the coolant level when cold every week: steady loss is the warning','Look at the underside of the oil filler cap for milky residue','Ask a garage for a cooling system pressure test'],notIt:'Coolant dripping from a hose or the radiator is an outside leak and much cheaper.',parts:['water pump','timing chain kit','coolant'],diy:'Pro',cost:'$$$',tags:['k_coolant','l_temp','sm_burn_oil']}),
 'engine-mount','front-bushes','ign-coil']},
{id:'chevrolet-silverado',make:'Chevrolet / GMC',model:'Silverado / Sierra',from:2014,to:2018,aka:['silverado','sierra','tahoe'],wps:[
 wp({id:'gm-afm-lifter',t:'AFM lifter failure (5.3 and 6.2 V8)',sys:'Engine',y:[2014,2018],yn:'V8 engines with cylinder deactivation (AFM)',sev:3,signs:['Ticking from the top of the engine that gets louder','Misfire codes, often on one cylinder','Rough running'],check:['Listen at the valve covers at idle for a loud tick on one side','Scan for misfire codes on cylinders 1, 4, 6 or 7 (the AFM cylinders)'],notIt:'A light even tick on both sides is normal injector noise.',parts:['AFM lifter kit','camshaft','valve lifter guide'],diy:'Pro',cost:'$$$',tags:['n_tick','d_misfire','l_cel']}),
 wp({id:'gm-8l90-shudder',t:'8-speed gearbox shudder',sys:'Gearbox',y:[2015,2018],yn:'8L90 / 8L45 automatic',sev:2,signs:['Shudder like driving over rumble strips between 40 and 90 km/h','Harsh or clunky shifts'],check:['Cruise at 50 to 80 km/h with light throttle and feel for the shudder','Ask a dealer about the gearbox fluid flush with the updated fluid'],notIt:'A vibration that grows with speed in every gear is more likely wheel balance.',parts:['transmission fluid','torque converter'],diy:'Pro',cost:'$$',tags:['d_judder','d_shift']}),
 'engine-mount']},
{id:'subaru-forester',make:'Subaru',model:'Forester / Impreza / XV',from:2011,to:2018,aka:['impreza','xv','crosstrek'],wps:[
 wp({id:'subaru-fb-oil',t:'High oil consumption (FB engines)',sys:'Engine',y:[2011,2015],yn:'2.0 and 2.5 FB boxer engines',sev:2,signs:['Oil level drops between services','Oil light on hard corners or braking'],check:['Top up to full, note the mileage, and check again after 1,000 km','Ask a Subaru dealer whether the car qualifies for the oil consumption fix'],notIt:'A steady level means no burning. Look for leaks at the cylinder heads instead.',parts:['piston ring set','engine oil'],diy:'Pro',cost:'$$$',tags:['d_oilburn','l_oil']}),
 'jatco-cvt','water-pump','front-bushes']},
{id:'vw-passat-b8',make:'Volkswagen',model:'Passat B8 / Arteon',from:2015,to:2022,aka:['arteon','passat b8'],wps:['vw-dq200','pcv-sep','water-pump','timing-chain']},
{id:'skoda-superb',make:'Skoda',model:'Superb',from:2009,to:2019,aka:['superb'],wps:['timing-chain','pcv-sep','water-pump','vw-dq200']},
{id:'seat-leon',make:'Seat',model:'Leon / Ibiza',from:2009,to:2019,aka:['ibiza','cupra'],wps:['vw-dq200','timing-chain','pcv-sep','water-pump']},
{id:'mg-zs',make:'MG',model:'ZS / MG5',from:2017,to:2024,aka:['mg5','zs'],wps:['ign-coil','engine-mount','front-bushes']},
{id:'fiat-tipo',make:'Fiat',model:'Tipo',from:2016,to:2022,aka:['egea'],wps:['ign-coil','engine-mount','front-bushes','timing-belt']},
{id:'renault-megane',make:'Renault',model:'Megane / Fluence',from:2009,to:2016,aka:['fluence','scenic'],wps:['timing-belt','engine-mount','front-bushes','ign-coil']},
{id:'rr-evoque',make:'Land Rover',model:'Range Rover Evoque',from:2012,to:2018,aka:['evoque'],wps:[
 wp({id:'zf9-shift',t:'Jerky shifts (9-speed automatic)',sys:'Gearbox',y:[2014,2018],yn:'ZF 9HP 9-speed automatic',sev:2,signs:['Clunky or delayed shifts, mostly 2 to 3','Hesitation pulling away'],check:['Ask a dealer if the gearbox software has been updated, most fixes are a software flash'],notIt:'A clunk over bumps only is suspension, not the gearbox.',parts:['TCM software update','transmission fluid'],diy:'Pro',cost:'$$',tags:['d_shift','d_judder']}),
 'front-bushes','engine-mount','water-pump']},
{id:'bmw-x5',make:'BMW',model:'X5 (E70/F15)',from:2007,to:2018,aka:['x5','x5m','x5 m','e70','f15'],wps:[
 wp({id:'bmw-ofhg',t:'Oil filter housing and valve cover gasket leaks',sys:'Engine',y:[2006,2018],yn:'BMW six-cylinder petrol engines',sev:2,signs:['Burning oil smell after driving','Oil on the exhaust or dripping under the engine','Oil in the alternator area'],check:['Look at the oil filter housing on the side of the engine for wet oil','Check the edges of the valve cover for oil seeping down onto the exhaust'],notIt:'Oil only at the back of the engine where it meets the gearbox may be the rear main seal.',parts:['oil filter housing gasket','valve cover gasket','oil cooler gasket'],diy:'Medium',cost:'$$',tags:['k_oil','sm_burn_oil','d_oilburn']}),
 'water-pump','front-bushes','ign-coil']}
];

/* ---------- more shared weak points ---------- */
wp({id:'timing-belt',t:'Timing belt overdue or worn',sys:'Engine',y:[2000,2030],yn:'Engines with a timing belt (not chain)',sev:3,
 signs:['No warning before it snaps. The engine just cuts out','Ticking or slapping from the belt cover','Cracks or missing teeth if inspected'],
 check:['Check the service book or stickers for when the belt was last changed (usually every 60,000-100,000 km or 4-5 years)','If there is no record, treat it as due. On many engines a snapped belt bends the valves'],
 notIt:'If your engine has a timing chain, this does not apply.',
 parts:['timing belt kit','water pump','tensioner pulley'],diy:'Pro',cost:'$$',tags:['n_tick','st_crank']});
wp({id:'steering-shaft',t:'Steering intermediate shaft clunk',sys:'Steering',y:[2006,2015],yn:'',sev:1,
 signs:['Clunk or knock felt in the steering wheel at low speed','Worse when turning while parked or over small bumps'],
 check:['Car parked, engine on: rock the wheel slightly left and right and feel for a knock in the column','A shop can confirm play in the intermediate shaft joint'],
 notIt:'A clunk from the wheels over bumps (not felt in the steering wheel) is more likely suspension.',
 parts:['steering intermediate shaft'],diy:'Medium',cost:'$$',tags:['n_click_turn','n_clunk_bump']});
wp({id:'front-bushes',t:'Front control arm bushes worn',sys:'Suspension',y:[2000,2030],yn:'High mileage, rough roads',sev:1,
 signs:['Knock from the front over bumps','Vague steering, car wanders','Uneven front tyre wear'],
 check:['With the car lifted, lever the control arm with a bar and watch the rubber bushes for movement or cracks','Look for cracked or split rubber'],
 notIt:'',parts:['front lower control arm','control arm bushing'],diy:'Medium',cost:'$',tags:['n_clunk_bump','d_pull']});

/* ---------- more models ---------- */
MODELS.push(
{id:'toyota-yaris',make:'Toyota',model:'Yaris / Vios',from:2006,to:2019,aka:['vios','echo'],wps:['water-pump','ign-coil','engine-mount','steering-shaft']},
{id:'toyota-rav4',make:'Toyota',model:'RAV4',from:2006,to:2018,wps:['toyota-oil','steering-shaft','water-pump','engine-mount']},
{id:'toyota-fortuner',make:'Toyota',model:'Fortuner',from:2005,to:2022,wps:['hilux-dpf','hilux-inj','engine-mount']},
{id:'honda-crv',make:'Honda',model:'CR-V',from:2007,to:2016,wps:[
 wp({id:'crv-ac',t:'AC compressor failure',sys:'AC',y:[2007,2011],yn:'',sev:2,signs:['AC blows warm','Grinding or rattling from the compressor','Metal debris can spread through the AC system'],check:['Engine on, AC on max: listen at the compressor for grinding, and check whether the clutch engages','If the compressor failed internally, the whole system usually needs flushing'],notIt:'If the clutch engages and it is quiet but warm, check refrigerant level first.',parts:['AC compressor','AC condenser','AC expansion valve','receiver drier'],diy:'Pro',cost:'$$$',tags:['d_ac']}),
 'accord-vtc',
 wp({id:'crv-locks',t:'Door lock actuators failing',sys:'Body',y:[2012,2016],yn:'',sev:1,signs:['A door will not lock or unlock with the remote','Buzzing from inside the door'],check:['Lock and unlock with the remote and listen at each door. A silent or buzzing door has a bad actuator'],notIt:'If no doors respond, check the key battery first.',parts:['door lock actuator'],diy:'Medium',cost:'$',tags:[]}),
 'engine-mount']},
{id:'hyundai-accent',make:'Hyundai',model:'Accent / Verna',from:2011,to:2019,aka:['verna','solaris'],wps:['ign-coil','engine-mount','front-bushes','mdps-coupler']},
{id:'hyundai-sonata',make:'Hyundai',model:'Sonata',from:2011,to:2019,wps:['theta2-bearing','mdps-coupler','ign-coil']},
{id:'hyundai-santafe',make:'Hyundai',model:'Santa Fe',from:2013,to:2018,wps:['theta2-bearing','mdps-coupler','engine-mount']},
{id:'kia-cerato',make:'Kia',model:'Cerato / Forte',from:2009,to:2018,aka:['forte'],wps:['theta2-bearing','mdps-coupler','ign-coil','engine-mount']},
{id:'kia-optima',make:'Kia',model:'Optima / K5',from:2011,to:2019,aka:['k5'],wps:['theta2-bearing','mdps-coupler','ign-coil']},
{id:'nissan-sentra',make:'Nissan',model:'Sentra',from:2013,to:2019,wps:['jatco-cvt','ign-coil','sunny-strut']},
{id:'nissan-xtrail',make:'Nissan',model:'X-Trail',from:2014,to:2020,aka:['xtrail','rogue'],wps:['jatco-cvt','qashqai-cond','engine-mount']},
{id:'mitsubishi-lancer',make:'Mitsubishi',model:'Lancer',from:2008,to:2017,aka:['lancer ex','evo','evolution'],wps:['jatco-cvt','front-bushes','ign-coil','engine-mount']},
{id:'chevrolet-optra',make:'Chevrolet',model:'Optra / Lacetti',from:2004,to:2013,aka:['lacetti','nubira','daewoo'],wps:[
 'timing-belt',
 wp({id:'optra-thermo',t:'Plastic thermostat housing leak',sys:'Cooling',y:[2004,2013],yn:'1.6 / 1.8 engines',sev:2,signs:['Coolant smell','Coolant dropping','Crust on the housing at the side of the engine'],check:['Engine cold: look at the plastic thermostat housing for cracks or dried coolant crust'],notIt:'',parts:['thermostat housing','thermostat','coolant'],diy:'Easy',cost:'$',tags:['k_coolant','l_temp']}),
 wp({id:'optra-vcg',t:'Valve cover gasket leaking into spark plug wells',sys:'Engine',y:[2004,2013],yn:'',sev:1,signs:['Misfire, especially when wet','Oil on the spark plugs or plug leads','Burning oil smell'],check:['Pull a spark plug lead and look for oil in the plug well'],notIt:'',parts:['valve cover gasket','spark plug tube seals','spark plugs','spark plug leads'],diy:'Easy',cost:'$',tags:['d_misfire','k_oil']}),
 'ign-coil']},
{id:'chevrolet-aveo',make:'Chevrolet',model:'Aveo / Sonic',from:2011,to:2016,aka:['sonic'],wps:['cruze-pcv','cruze-coolant','water-pump','timing-belt']},
{id:'vw-jetta',make:'Volkswagen',model:'Jetta / Passat',from:2009,to:2019,aka:['bora'],wps:['golf-dq200','golf-chain','golf-pump','golf-carbon','pcv-sep']},
{id:'skoda-octavia',make:'Skoda',model:'Octavia',from:2009,to:2019,wps:['golf-dq200','golf-chain','golf-pump','pcv-sep']},
{id:'renault-logan',make:'Renault',model:'Logan / Sandero / Duster',from:2008,to:2020,aka:['sandero','duster','dacia','dacia logan','dacia sandero','dacia duster'],wps:['ign-coil','timing-belt','engine-mount','front-bushes']},
{id:'mercedes-e',make:'Mercedes-Benz',model:'E-Class (W212)',from:2009,to:2016,aka:['e200','e220','e250','e300','e350','e400','e500','e550','e63','e 63','amg e','w212','e class','eclass'],wps:['w204-esl','w204-cam','engine-mount','oil-leaks-gaskets']},
{id:'bmw-5',make:'BMW',model:'5 Series (E60/F10)',from:2005,to:2016,aka:['520i','520d','523i','525i','528i','530i','535i','540i','550i','m5','e60','f10','5 series','520e','525d','530d','530e','535d'],wps:['bmw-ofhg','bmw-pump','bmw-n20','bmw-tank']},
{id:'peugeot-3008',make:'Peugeot',model:'3008 / 5008',from:2009,to:2016,aka:['3008','5008'],wps:['pug-chain','pug-thermo','golf-carbon']},
{id:'peugeot-206',make:'Peugeot',model:'206 / 207',from:2000,to:2014,aka:['206','207'],wps:['pug-al4','timing-belt','pug-thermo','front-bushes']},
{id:'mazda-3',make:'Mazda',model:'Mazda3',from:2004,to:2013,aka:['axela'],wps:['engine-mount','front-bushes','ign-coil']}
);
MODELS.forEach(m=>{ m.wps = m.wps.filter(Boolean); });

/* ---------- Dig deeper: symptoms -> general causes ---------- */
function c(t,check,parts,diy,cost){ return {t,check,parts:parts||[],diy:diy||'',cost:cost||''}; }
const SYMPTOM_GROUPS = [
{id:'noise',t:'A noise',icon:'🔊',items:[
 {id:'n_cold_rattle',t:'Rattle for a few seconds on a cold start',causes:[
  c('Timing chain or tensioner wear','Listen at the front/top of the engine on a cold start after sitting overnight. Scan for cam timing codes (P0016-P0019).',['timing chain kit','timing chain tensioner'],'Pro','$$$'),
  c('Cam phaser / VVT actuator','A short grinding rattle that stops once oil pressure builds.',['cam phaser','VVT actuator'],'Pro','$$'),
  c('Loose exhaust heat shield','Tap the exhaust shields under the car with your hand: a matching rattle means a loose shield.',['exhaust heat shield clamp'],'Easy','$')]},
 {id:'n_knock',t:'Knocking from the engine that gets faster with revs',causes:[
  c('Low oil / bearing wear','Check the dipstick first. A deep knock that grows with load is serious: stop driving and get it checked.',['engine oil and filter','connecting rod bearings'],'Pro','$$$'),
  c('Wrong or low-quality fuel (pinging)','A light metallic rattle when accelerating uphill. Try a tank of the recommended octane.',['fuel system cleaner'],'Easy','$'),
  c('Knock sensor or carbon build-up','Scan for knock sensor codes (P0325-P0334).',['knock sensor'],'Medium','$')]},
 {id:'n_tick',t:'Ticking at idle',causes:[
  c('Normal injector noise (direct injection)','A light, even tick that sounds the same on every similar car is normal.',[],'',''),
  c('Exhaust manifold leak','Ticking that is loudest when cold and fades as metal expands. Look for black soot at the manifold.',['exhaust manifold gasket','exhaust manifold studs'],'Medium','$$'),
  c('Valve clearance or hydraulic lifter','Listen at the valve cover with a long screwdriver to your ear.',['hydraulic lifters','valve cover gasket'],'Pro','$$')]},
 {id:'n_squeal',t:'Squeal or chirp from the belt area',causes:[
  c('Worn drive belt','Look for cracks or a glazed, shiny belt. Squeal on start or with AC on.',['serpentine belt (drive belt)'],'Easy','$'),
  c('Belt tensioner or idler pulley','With the engine off, spin each pulley by hand: roughness or wobble means a worn bearing.',['belt tensioner','idler pulley'],'Easy','$'),
  c('Water pump or alternator bearing','Remove the belt and wiggle each pulley for play.',['water pump','alternator'],'Medium','$$')]},
 {id:'n_hiss',t:'Hiss or whistle at idle',causes:[
  c('Vacuum leak','Listen around the intake for a hiss. Spray soapy water on hoses: bubbles or idle change show the leak.',['vacuum hose','intake manifold gasket'],'Easy','$'),
  c('PCV valve / oil separator','Open the oil filler cap at idle: strong suction or a whistle change means a failed PCV.',['PCV valve','oil separator'],'Easy','$'),
  c('Turbo boost hose leak (turbo cars)','Whistle under boost. Look for oily, split intercooler hoses.',['intercooler hose','boost pipe'],'Easy','$')]},
 {id:'n_whine_speed',t:'Whine or hum that changes with road speed',causes:[
  c('Wheel bearing','A hum that gets louder when you swerve gently left or right. Lift the car and rock each wheel at top and bottom for play.',['wheel bearing / hub assembly'],'Medium','$$'),
  c('Tyre noise (uneven wear)','Run your hand over the tread: saw-tooth edges mean cupping.',['tyres'],'Easy','$$'),
  c('Gearbox or differential bearing','Whine that changes when you accelerate vs coast. Check the gearbox oil level.',['gearbox oil','differential oil'],'Pro','$$$')]},
 {id:'n_whine_turn',t:'Whine when turning the steering wheel',causes:[
  c('Low power steering fluid','Check the reservoir level and look for leaks at the hoses and rack.',['power steering fluid','power steering hose'],'Easy','$'),
  c('Power steering pump wear','Whine that stays after topping up, worse when cold.',['power steering pump'],'Medium','$$')]},
 {id:'n_grind_brake',t:'Grinding or squealing when braking',causes:[
  c('Worn brake pads','Look through the wheel: under 3 mm of pad left, or metal-on-metal grinding, means replace now.',['brake pads','brake discs (rotors)'],'Easy','$'),
  c('Stuck caliper','One wheel much hotter than the others after a drive, or the car pulls when braking.',['brake caliper','caliper slide pin kit'],'Medium','$$'),
  c('Stone stuck in the brake','A sudden scraping noise that started after gravel roads.',[],'Easy','')]},
 {id:'n_clunk_bump',t:'Clunk or knock over bumps',causes:[
  c('Anti-roll bar links','Grab each link with the car on the ground and shake it: play means worn.',['sway bar link (stabilizer link)'],'Easy','$'),
  c('Control arm bushes or ball joints','Lift the car and lever the arm with a bar, watching for movement.',['control arm','ball joint','control arm bushing'],'Medium','$$'),
  c('Shock absorber or strut mount','Push down hard on each corner: more than one bounce, or a knock from the top mount, means worn.',['shock absorber','strut mount'],'Medium','$$')]},
 {id:'n_click_turn',t:'Clicking when turning at full lock',causes:[
  c('Outer CV joint','Drive in a tight circle slowly: rhythmic clicking that speeds up with speed. Look for a torn rubber boot and grease spray.',['CV joint / driveshaft','CV boot kit'],'Medium','$$'),
  c('Steering column coupler','A knock you feel through the steering wheel while turning slowly.',['steering column coupler'],'Medium','$')]}
]},
{id:'light',t:'A warning light',icon:'⚠️',items:[
 {id:'l_cel',t:'Check engine light on (steady)',causes:[
  c('Read the code first','A cheap OBD2 Bluetooth reader shows the code on your phone. The code tells you which system to look at.',['OBD2 scanner'],'Easy','$'),
  c('Loose fuel cap','Re-tighten the cap until it clicks; the light can take a few drives to clear.',['fuel cap'],'Easy','$'),
  c('Oxygen sensor or catalytic converter','Codes P0130-P0167 or P0420. Higher fuel use.',['oxygen sensor','catalytic converter'],'Medium','$$')]},
 {id:'l_cel_flash',t:'Check engine light flashing',causes:[
  c('Active misfire: reduce load now','A flashing light means unburnt fuel is damaging the catalytic converter. Drive gently and get it checked.',[],'',''),
  c('Ignition coil or spark plug','Scan for P0301-P0306 and swap the coil to another cylinder to see if the fault moves.',['ignition coil','spark plugs'],'Easy','$')]},
 {id:'l_oil',t:'Oil pressure light',causes:[
  c('Low oil level: stop the engine','Stop safely and check the dipstick. Driving with no oil pressure destroys an engine in minutes.',['engine oil'],'Easy','$'),
  c('Faulty oil pressure switch','If the oil level is fine and the light flickers, a mechanic can test with a gauge.',['oil pressure switch'],'Easy','$'),
  c('Worn oil pump or blocked pickup','Confirmed low pressure on a gauge with correct oil level.',['oil pump','oil pickup tube'],'Pro','$$$')]},
 {id:'l_batt',t:'Battery / charging light',causes:[
  c('Alternator not charging','Measure battery voltage with the engine running: under 13.2 V means not charging.',['alternator'],'Medium','$$'),
  c('Broken or slipping drive belt','Look at the belt: if it is missing or loose, the alternator is not turning.',['serpentine belt (drive belt)'],'Easy','$'),
  c('Corroded battery terminals','Look for white or green crust at the terminals.',['battery terminals'],'Easy','$')]},
 {id:'l_temp',t:'Temperature high / overheating',causes:[
  c('Low coolant (leak)','When cold, check the reservoir. Look for drips and crust at hoses, radiator and water pump.',['coolant','radiator hose'],'Easy','$'),
  c('Thermostat stuck closed','Engine heats up fast and the upper radiator hose stays cold.',['thermostat'],'Easy','$'),
  c('Cooling fan not working','At idle when hot, the fan should come on. Check fan fuse and relay.',['radiator fan','fan relay'],'Medium','$$'),
  c('Water pump failure','Coolant crust at the pump, or no flow when the thermostat is open.',['water pump'],'Medium','$$')]},
 {id:'l_abs',t:'ABS or brake warning light',causes:[
  c('Low brake fluid','Check the reservoir. Low fluid can mean worn pads or a leak.',['brake fluid'],'Easy','$'),
  c('ABS wheel speed sensor','Scan for ABS codes: they show which wheel. Check the wire for damage.',['ABS wheel speed sensor'],'Easy','$')]},
 {id:'l_trans',t:'Gearbox warning / limp mode',causes:[
  c('Low or old gearbox fluid','Check the level if there is a dipstick, and ask when it was last changed.',['transmission fluid'],'Medium','$'),
  c('Solenoid or valve body fault','Scan gearbox codes (P07xx).',['transmission solenoid','valve body'],'Pro','$$'),
  c('Gearbox control module','Communication codes (U0101) or stuck in one gear.',['transmission control module (TCM)'],'Medium','$$')]},
 {id:'l_dpf',t:'DPF light (diesel)',causes:[
  c('Too many short trips','Drive at a steady highway speed for 20-30 minutes to let it regenerate.',[],'Easy',''),
  c('Faulty DPF pressure sensor','Scan for P2002/P2452. The sensor or its hoses often fail.',['DPF differential pressure sensor'],'Easy','$'),
  c('Clogged DPF','Needs a forced regeneration or cleaning.',['DPF cleaning','diesel particulate filter'],'Pro','$$$')]},
 {id:'l_airbag',t:'Airbag light',causes:[
  c('Seat connector under the front seat','Ignition off, check the yellow connectors under the seats are firmly plugged in.',['seat airbag connector'],'Easy','$'),
  c('Clock spring','Horn or steering wheel buttons also stopped working.',['clock spring (spiral cable)'],'Medium','$$')]}
]},
{id:'leak',t:'A leak or puddle',icon:'💧',items:[
 {id:'k_coolant',t:'Green, pink or orange puddle, sweet smell',causes:[
  c('Radiator hose or clamp','Look along each hose for wet spots or crust. Squeeze hoses when cold. Soft or cracked means replace.',['radiator hose','hose clamp'],'Easy','$'),
  c('Radiator','Look for crust on the radiator core or plastic end tanks.',['radiator'],'Medium','$$'),
  c('Water pump','Crust at the pump weep hole.',['water pump'],'Medium','$$')]},
 {id:'k_oil',t:'Brown or black oily drip',causes:[
  c('Valve cover gasket','Oil along the top edge of the engine.',['valve cover gasket'],'Easy','$'),
  c('Oil pan gasket or drain plug','Oil at the bottom of the engine. Check the drain plug washer first.',['oil drain plug washer','oil pan gasket'],'Easy','$'),
  c('Oil filter or filter housing','Oil around the filter area.',['oil filter','oil filter housing gasket'],'Easy','$')]},
 {id:'k_atf',t:'Red or pink oily drip (front/middle)',causes:[
  c('Gearbox oil pan or cooler line','Look under the gearbox for wetness.',['transmission pan gasket','transmission cooler line'],'Medium','$$'),
  c('Power steering hose (older cars)','Leak near the steering rack or pump.',['power steering hose'],'Medium','$')]},
 {id:'k_water',t:'Clear water under the front passenger side',causes:[
  c('Normal AC condensation','Clear, odourless water after using the AC is normal. No fix needed.',[],'',''),
  c('Blocked AC drain (water inside the car)','If the passenger footwell is wet instead, the AC drain tube is blocked.',['AC drain tube'],'Easy','$')]},
 {id:'k_brake',t:'Clear-yellow oily fluid near a wheel',causes:[
  c('Brake fluid leak: do not drive','Brake fluid near a wheel or the master cylinder is a safety risk. Check the reservoir level.',['brake hose','brake caliper','brake master cylinder'],'Pro','$$')]}
]},
{id:'smell',t:'A smell',icon:'👃',items:[
 {id:'sm_burn_oil',t:'Burning oil smell, mostly when the engine is hot',causes:[
  c('Valve cover gasket leaking onto the exhaust','Engine cold: look at the edges of the valve cover and the exhaust manifold below it for wet oil or burnt black crust.',['valve cover gasket','spark plug tube seals'],'Medium','$'),
  c('Oil spilled during a recent oil change','If the smell started right after a service and fades in a few days, it is spilled oil burning off. Check the filter and drain plug are dry.',['oil filter','drain plug washer'],'Easy','$'),
  c('Turbo or oil cooler leak','Turbo engines: look for oil around the turbo pipes and the oil cooler. Blue smoke as well points to the turbo seals.',['turbo oil feed line','oil cooler gasket','turbocharger'],'Pro','$$')]},
 {id:'sm_fuel',t:'Petrol or diesel smell',causes:[
  c('Loose or worn fuel cap','Check the cap clicks shut and the rubber seal is not cracked. A check engine light for an EVAP leak often comes with it.',['fuel cap'],'Easy','$'),
  c('Leaking fuel line or injector seal','Smell under the bonnet, especially with the engine running. Look for wet or shiny spots on fuel lines and injectors. Fuel near a hot engine is a fire risk: do not drive until it is checked.',['fuel injector o-ring','fuel line','fuel rail seal'],'Pro','$$'),
  c('EVAP canister or purge valve','Smell around the car after parking, with an EVAP code (P0440 to P0456).',['EVAP purge valve','charcoal canister'],'Medium','$$')]},
 {id:'sm_egg',t:'Rotten egg smell',causes:[
  c('Catalytic converter failing','Sulphur smell from the exhaust with loss of power or a rattle under the car. Scan for P0420.',['catalytic converter'],'Pro','$$$'),
  c('Engine running rich','Smell plus higher fuel use or black smoke. Scan for oxygen sensor codes.',['oxygen sensor','air filter'],'Medium','$$'),
  c('Battery overcharging','Smell under the bonnet near the battery, maybe with a swollen battery case. Get the charging voltage tested: above about 14.8 V is too high.',['car battery','alternator voltage regulator'],'Medium','$$')]},
 {id:'sm_electric',t:'Burning plastic or electrical smell',causes:[
  c('Short circuit or melting wiring','Stop and switch the engine off if you see smoke or the smell is strong. Check for blown fuses and hot or melted connectors. Get it checked before driving again.',['fuse','wiring harness repair'],'Pro','$$'),
  c('Blower motor resistor overheating','Smell from the vents when the fan is on, and the fan may only work on some speeds.',['blower motor resistor','blower motor'],'Easy','$'),
  c('Something touching the exhaust','A plastic bag or debris stuck under the car melts on the exhaust. Look underneath once the car has cooled.',[],'Easy','')]},
 {id:'sm_hot',t:'Hot, burning smell after driving (brakes or clutch)',causes:[
  c('Sticking brake caliper','After a drive, carefully hold your hand near each wheel: one much hotter than the others means that brake is dragging. The car may also pull to one side.',['brake caliper','caliper slide pin kit','brake pads'],'Medium','$$'),
  c('Clutch slipping (manual)','Revs rise without the car speeding up, especially uphill. A strong smell after hill starts is normal now and then, but not every drive.',['clutch kit'],'Pro','$$$'),
  c('Handbrake not fully releasing','Check the handbrake light goes out and the rear wheels are not hot.',['handbrake cable','rear brake shoes'],'Medium','$')]},
 {id:'sm_musty',t:'Musty smell from the AC vents',causes:[
  c('Dirty cabin air filter','The filter usually sits behind the glovebox. Replace it if it is grey or damp.',['cabin air filter'],'Easy','$'),
  c('Mould on the AC evaporator','Use an AC cleaning foam or ask a garage to clean it. Turning the AC off a minute before you park helps it dry out.',['AC evaporator cleaner'],'Easy','$'),
  c('Blocked AC drain','Water on the passenger floor plus the smell means the drain tube under the car is blocked.',['AC drain tube'],'Medium','$')]}
]},
{id:'electric',t:'Electrical and comfort',icon:'🔌',items:[
 {id:'e_batt_drain',t:'Battery keeps going flat',causes:[
  c('Old or weak battery','Batteries usually last 3 to 5 years. A free load test at a parts shop tells you its health.',['car battery'],'Easy','$$'),
  c('Something draining it while parked','Check for a boot, glovebox or interior light staying on. Aftermarket alarms and chargers left plugged in are common culprits.',['fuse','interior light switch'],'Medium','$'),
  c('Alternator not charging','With the engine running, the voltage at the battery should be about 13.8 to 14.7 V. Lower means the alternator is not charging.',['alternator','alternator belt'],'Medium','$$')]},
 {id:'e_dim',t:'Lights dim or flicker',causes:[
  c('Alternator or voltage regulator','Lights brighten when you rev and dim at idle. Get the charging system tested.',['alternator','voltage regulator'],'Medium','$$'),
  c('Loose or corroded earth (ground) strap','Look at the cable from the battery negative to the body and engine for corrosion or looseness.',['battery earth strap','battery terminal'],'Easy','$'),
  c('Weak battery','Dim lights and slow cranking together point to the battery.',['car battery'],'Easy','$$')]},
 {id:'e_window',t:'Power window slow or stuck',causes:[
  c('Window regulator worn','A crunching or grinding noise, or the glass drops or tilts, means the regulator cable or track.',['window regulator'],'Medium','$$'),
  c('Window motor failing','You hear the motor click or hum but the glass barely moves.',['window motor'],'Medium','$$'),
  c('Switch fault','Test the window from the driver master switch and the door switch. Works from one but not the other means a bad switch.',['power window switch'],'Easy','$')]},
 {id:'e_heater',t:'Heater blows cold',causes:[
  c('Low coolant or air in the system','Check the coolant level when cold. Top up and bleed the air out.',['coolant','radiator cap'],'Easy','$'),
  c('Thermostat stuck open','The temperature gauge stays low or takes ages to warm up.',['thermostat'],'Medium','$'),
  c('Blend door actuator','Air temperature does not change when you turn the dial, sometimes with a clicking behind the dashboard.',['blend door actuator'],'Medium','$$')]},
 {id:'e_fan',t:'Fan only works on the top speed',causes:[
  c('Blower motor resistor','This is almost always the resistor. It is cheap and usually sits under the dashboard near the fan.',['blower motor resistor'],'Easy','$')]},
 {id:'e_tpms',t:'Tyre pressure warning light',causes:[
  c('Low tyre pressure','Check all four tyres when cold against the sticker in the driver door frame.',['tyre pressure gauge'],'Easy','$'),
  c('Slow puncture','One tyre keeps losing air. Look for a nail and ask a tyre shop to check.',['tyre repair kit'],'Easy','$'),
  c('TPMS sensor battery dead','The light flashes for about a minute and then stays on. Sensors last about 5 to 10 years.',['TPMS sensor'],'Medium','$$')]}
]},
{id:'smoke',t:'Smoke from the exhaust',icon:'💨',items:[
 {id:'s_blue',t:'Blue / grey smoke',causes:[
  c('Worn valve stem seals','Puff of blue smoke on start-up after sitting.',['valve stem seals'],'Pro','$$'),
  c('Worn piston rings','Blue smoke under acceleration and oil level dropping.',['piston ring set'],'Pro','$$$'),
  c('Turbo seal leak (turbo cars)','Blue smoke under boost; oil inside intercooler pipes.',['turbocharger'],'Pro','$$$')]},
 {id:'s_white',t:'Thick white smoke, sweet smell',causes:[
  c('Head gasket','Coolant dropping with no leak, bubbles in the reservoir, white sweet smoke. A combustion leak test confirms it.',['head gasket set','cylinder head bolts'],'Pro','$$$'),
  c('Normal condensation','Thin white vapour on a cold morning that disappears when warm is normal.',[],'',''),
  c('DPF regeneration (diesel)','Short bursts during regeneration can be normal.',[],'','')]},
 {id:'s_black',t:'Black smoke',causes:[
  c('Dirty air filter','Pull the air filter: dark and clogged means replace.',['air filter'],'Easy','$'),
  c('Leaking or worn injectors','Black smoke and rough idle, worse on diesels.',['fuel injectors','injector seals'],'Pro','$$'),
  c('Faulty MAF sensor','Scan for MAF codes (P0100-P0104).',['MAF sensor'],'Easy','$')]}
]},
{id:'start',t:'Starting problems',icon:'🔑',items:[
 {id:'st_click',t:'Clicks but will not crank',causes:[
  c('Weak battery','Headlights dim when you try to start. Measure: under 12.2 V when off means low.',['car battery'],'Easy','$$'),
  c('Corroded terminals','Clean the terminals and tighten the clamps.',['battery terminals'],'Easy','$'),
  c('Starter motor','Battery is good but you hear one click. Tapping the starter may get one more start.',['starter motor'],'Medium','$$')]},
 {id:'st_crank',t:'Cranks but will not start',causes:[
  c('No fuel pressure','Turn the key to ON and listen for the fuel pump humming for 2 seconds.',['fuel pump','fuel pump relay','fuel filter'],'Medium','$$'),
  c('Crankshaft position sensor','Rev counter does not move while cranking.',['crankshaft position sensor'],'Easy','$'),
  c('Immobiliser / key','Security light flashing. Try the spare key.',['key transponder','key battery'],'Easy','$')]},
 {id:'st_slow',t:'Cranks slowly',causes:[
  c('Battery going weak','Battery older than 4-5 years. Get a free load test at a parts shop.',['car battery'],'Easy','$$'),
  c('Bad earth strap','Check the engine-to-body earth cable for corrosion.',['ground strap'],'Easy','$')]},
 {id:'st_key',t:'Key will not turn / steering locked',causes:[
  c('Steering lock under tension','Wiggle the steering wheel while turning the key.',[],'Easy',''),
  c('Worn key or ignition barrel','Try the spare key.',['ignition lock cylinder'],'Medium','$$'),
  c('Electronic steering lock','No motor sound when turning the key (some European cars).',['electronic steering lock module'],'Medium','$$$')]}
]},
{id:'drive',t:'How it drives',icon:'🛞',items:[
 {id:'d_vib_speed',t:'Vibration at higher speed',causes:[
  c('Wheel balance','Vibration in the steering wheel at 90-120 km/h. A tyre shop can balance them.',['wheel balancing'],'Easy','$'),
  c('Bent rim or tyre bulge','Look at each tyre for bulges and spin the wheel to see wobble.',['tyres','wheel rim'],'Easy','$$'),
  c('Worn inner CV joint / driveshaft','Vibration under acceleration that goes away when coasting.',['CV joint / driveshaft'],'Medium','$$')]},
 {id:'d_vib_brake',t:'Vibration when braking',causes:[
  c('Warped brake discs','Steering wheel shakes when braking from speed.',['brake discs (rotors)','brake pads'],'Easy','$$')]},
 {id:'d_vib_idle',t:'Vibration at idle',causes:[
  c('Engine mounts','Watch the engine rock while shifting between D and R with the brake held.',['engine mount'],'Medium','$$'),
  c('Misfire','Scan for misfire codes.',['ignition coil','spark plugs'],'Easy','$')]},
 {id:'d_pull',t:'Pulls to one side',causes:[
  c('Tyre pressure','Check all four pressures against the sticker in the door frame.',[],'Easy',''),
  c('Wheel alignment','Uneven tyre wear on one edge.',['wheel alignment'],'Easy','$'),
  c('Sticking brake caliper','Pulls more when braking; one wheel hot.',['brake caliper'],'Medium','$$')]},
 {id:'d_shift',t:'Harsh shifts or slipping',causes:[
  c('Low or old gearbox fluid','Check level and condition: dark or burnt smell means change it.',['transmission fluid'],'Medium','$'),
  c('Shift solenoid','Scan gearbox codes.',['transmission solenoid'],'Pro','$$'),
  c('Worn clutch (manual)','Revs rise in a high gear without speeding up.',['clutch kit'],'Pro','$$')]},
 {id:'d_judder',t:'Shudder when pulling away',causes:[
  c('Clutch judder (manual or dual-clutch)','Shudder in 1st gear from a stop.',['clutch kit','dual mass flywheel'],'Pro','$$$'),
  c('Engine or gearbox mounts','Clunk and shudder on take-off.',['engine mount','transmission mount'],'Medium','$$'),
  c('Torque converter / CVT','Automatic shudder on light throttle.',['transmission fluid','torque converter'],'Pro','$$$')]},
 {id:'d_misfire',t:'Rough idle or misfiring',causes:[
  c('Ignition coil or spark plugs','Scan for P0301-P0306 and swap coils between cylinders.',['ignition coil','spark plugs'],'Easy','$'),
  c('Vacuum leak','Hissing; lean codes P0171/P0174.',['vacuum hose','intake manifold gasket'],'Easy','$'),
  c('Dirty throttle body','Idle hunting up and down. Clean with throttle body cleaner.',['throttle body cleaner'],'Easy','$')]},
 {id:'d_power',t:'Loss of power',causes:[
  c('Clogged air filter','Pull and inspect the air filter.',['air filter'],'Easy','$'),
  c('Fuel filter or pump','Power drops at high speed or uphill.',['fuel filter','fuel pump'],'Medium','$$'),
  c('Turbo boost leak or limp mode','Scan codes; look for split boost hoses.',['intercooler hose','turbocharger'],'Medium','$$')]},
 {id:'d_ac',t:'AC not blowing cold',causes:[
  c('Low refrigerant (leak)','A shop can test pressure and add UV dye to find the leak.',['AC refrigerant','AC O-ring kit'],'Medium','$'),
  c('Compressor clutch not engaging','Engine on, AC max: the front plate of the compressor should spin.',['AC compressor clutch relay','AC compressor'],'Medium','$$'),
  c('Blocked cabin filter or condenser','Weak airflow or condenser full of dirt.',['cabin air filter','AC condenser'],'Easy','$')]},
 {id:'d_heavy_steer',t:'Steering feels heavy',causes:[
  c('Low power steering fluid','Hydraulic steering: check the reservoir level and look for leaks around the pump and rack. A whine when turning usually comes with it.',['power steering fluid','power steering hose'],'Easy','$'),
  c('Low or uneven tyre pressure','Check the front tyres first: it is free.',['tyre pressure gauge'],'Easy','$'),
  c('Electric power steering fault','A steering warning light and suddenly heavy steering point to the electric system. Scan for codes.',['power steering motor','steering angle sensor'],'Pro','$$$')]},
 {id:'d_brake_pedal',t:'Brake pedal feels soft or sinks',causes:[
  c('Brake fluid leak','Check the fluid level and look for wet spots inside the wheels and under the car. Do not drive if the pedal sinks to the floor.',['brake fluid','brake hose','brake caliper'],'Pro','$$'),
  c('Air in the brake lines','A spongy pedal that firms up when you pump it. The brakes need bleeding.',['brake fluid'],'Medium','$'),
  c('Master cylinder wearing out','The pedal slowly sinks while you hold it down at a stop, with no visible leak.',['brake master cylinder'],'Pro','$$')]},
 {id:'d_overheat_traffic',t:'Overheats only in traffic',causes:[
  c('Radiator fan not working','Let the engine idle with the AC on: the fan should start. If it does not, check its fuse and relay.',['radiator fan','radiator fan relay'],'Medium','$$'),
  c('Blocked radiator fins','Look through the grille for dirt, bugs or bent fins. Gently clean them with a hose from behind.',['radiator'],'Easy','$'),
  c('Low coolant','Check the level when cold and look for leaks.',['coolant','radiator hose'],'Easy','$')]},
 {id:'d_clutch',t:'Clutch problems (manual)',causes:[
  c('Worn clutch slipping','Revs rise but the car does not speed up, mostly in high gears or uphill.',['clutch kit'],'Pro','$$$'),
  c('Clutch hydraulics leaking','The pedal feels soft or stays down, or gears are hard to engage. Check the clutch fluid reservoir.',['clutch master cylinder','clutch slave cylinder'],'Medium','$$'),
  c('Worn release bearing','A whir or squeal that changes when you press the clutch pedal.',['clutch release bearing'],'Pro','$$')]},
 {id:'d_oilburn',t:'Using oil between changes',causes:[
  c('External leak','Look under the car for drips first.',['valve cover gasket','oil pan gasket'],'Easy','$'),
  c('PCV valve','A cheap first fix before anything major.',['PCV valve'],'Easy','$'),
  c('Worn rings or valve seals','Blue smoke and sooty plugs.',['piston ring set','valve stem seals'],'Pro','$$$')]}
]}
];
/* services, not parts: the part finder shows garages instead of shops for these */
const SERVICES = new Set(['walnut blasting service','DPF cleaning','wheel alignment','wheel balancing','TCM software update','ECU software update','compression test','module repair service']);
const SYMPTOMS = {}; SYMPTOM_GROUPS.forEach(g=>g.items.forEach(s=>{ s.group=g.id; SYMPTOMS[s.id]=s; }));
