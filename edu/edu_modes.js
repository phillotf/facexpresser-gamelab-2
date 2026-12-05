// ---------- EDU Lab: learning activities ----------
const EDUMODES=[
 {id:'e_piggy',emo:'🐷',crit:'M',name:'Piggy bank',short:'Press to drop coins in the piggy bank',how:'Each press drops a coin into the piggy bank and says its name. There is no wrong press.',tests:'Money: coin names. Cause and effect.'},
 {id:'e_coin',emo:'🪙',crit:'M',name:'Which coin?',short:'Find the coin or note you hear',how:'A coin or note is asked for. Choose it from the coins on the screen.',tests:'Money: recognising coins and notes.'},
 {id:'e_cheap',emo:'🏷️',crit:'M',name:'Cheapest wins',short:'Find the cheapest thing',how:'Things with price tags. Choose the cheapest one (or the dearest one on the harder level).',tests:'Money: comparing prices.'},
 {id:'e_enough',emo:'👛',crit:'M',name:'Enough money?',short:'Is there enough money? Yes or no',how:'Look at the money in the purse and the price. Choose Yes if there is enough money, No if not.',tests:'Money: comparing an amount with a price.'},
 {id:'e_pay',emo:'🛒',crit:'M',name:'Pay for it',short:'Choose coins to pay the right amount',how:'Choose coins one at a time until you have paid the price. A coin that is too much bounces back.',tests:'Money: making an amount with coins.'},
 {id:'e_need',emo:'❓',crit:'1.1',name:'What do I need to know?',short:'Choose the information you need',how:'A small story is read out. Choose the piece of information that is needed.',tests:'F7 1.1: identifying the information required.'},
 {id:'e_tp',emo:'⏰',crit:'1.1',name:'Time or price?',short:'Is the question about a time or a price?',how:'A question is read out. Choose the clock if it needs a time, the money if it needs a price.',tests:'F7 1.1: identifying the information required.'},
 {id:'e_where',emo:'📱',crit:'1.2',name:'Where would I look?',short:'Choose the right device to find out',how:'A question is read out. Choose the device or screen that would give the answer.',tests:'F7 1.2: choosing a suitable ICT source.'},
 {id:'e_phone',emo:'📲',crit:'2.1',name:'My phone',short:'Open the right app and find the answer',how:'A pretend phone. Open the right app, choose from its menu and read the answer.',tests:'F7 2.1: using icons and menus on a phone.'},
 {id:'e_search',emo:'🔍',crit:'2.1',name:'Picture search',short:'Search, then choose the best result',how:'A simple search page. Choose the search word, press Search, then pick the best result.',tests:'F7 2.1: using a search page.'},
 {id:'e_kiosk',emo:'🖥️',crit:'2.1',name:'Shop screen',short:'Touch the menus to find the price',how:'A touch screen in a shop. Choose the type of thing, then the thing, and read the price.',tests:'F7 2.1: using a touch screen in a store.'},
 {id:'e_board',emo:'🚉',crit:'2.1',name:'Departure board',short:'Find your train on the board',how:'A station departure board. Find the right train and read its time.',tests:'F7 2.1 and 1.1: finding a train time.'},
 {id:'e_mission',emo:'🎯',crit:'1.1 1.2 2.1 M',name:'Shopping mission',short:'Find the price, then pay for it',how:'A real-life task: decide what you need to know, choose where to look, use the shop screen and pay.',tests:'F7 1.1, 1.2, 2.1 and money together.'}
].map(m=>Object.assign({game:'edu',sw:1,long:false},m));
MODES.push(...EDUMODES);
{const WEMO={t_fire:'🎆',m_song:'🎵',t_light:'🚦',t_drum:'🥁',t_two:'🪟',t_scan:'🔀',c_pizza:'🍕'};for(const k in WEMO){const m=MODES.find(x=>x.id===k);if(m) m.emo=WEMO[k];}}
