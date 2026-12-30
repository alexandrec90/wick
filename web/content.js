// Built-in units. Add to the END of a unit or list: saved progress refers to unit ids and item positions.
(function (root) {
  const v = (id, title, rows) => ({ id, title, kind: 'vocab', items: rows.map(([word, pos, def, ex]) => ({ word, pos, def, ex })) });
  // y is the year (negative for BC); ev is the short label used when putting events in order
  const h = (id, title, rows) => ({ id, title, kind: 'facts', items: rows.map(([q, a, w, note, y, ev]) => ({ q, a, w, note, y, ev })) });

  const vocab = [
    v('v1', 'Describing people', [
      ['garrulous', 'adjective', 'talking too much, especially about trivial things', 'Our ___ taxi driver covered his divorce, his knees and the weather before the first light.'],
      ['taciturn', 'adjective', 'saying very little by nature', 'The ___ farmer answered every question with a nod.'],
      ['magnanimous', 'adjective', 'generous and forgiving, especially to a rival', 'She was ___ in victory and praised her opponent first.'],
      ['obsequious', 'adjective', 'far too eager to please or obey', 'The ___ waiter laughed loudly at every one of the millionaire\'s jokes.'],
      ['truculent', 'adjective', 'quick to argue or fight', 'The ___ customer was shouting before anyone had said no.'],
      ['phlegmatic', 'adjective', 'calm and hard to excite', 'Even as the engine smoked, the ___ pilot sounded faintly bored.'],
      ['sanguine', 'adjective', 'optimistic, especially in a bad situation', 'Despite three failed launches, the founder stayed ___ about the fourth.'],
      ['perfidious', 'adjective', 'treacherous; guilty of betraying trust', 'The ___ adviser had been selling the king\'s plans to the enemy.'],
    ]),
    v('v2', 'Arguing well', [
      ['equivocate', 'verb', 'to speak vaguely in order to avoid committing', 'Asked if taxes would rise, the minister began to ___.'],
      ['specious', 'adjective', 'seeming right but actually wrong', 'His ___ argument sounded clever until someone checked the figures.'],
      ['cogent', 'adjective', 'clear, logical and convincing', 'Her case was so ___ that the board approved it without a single question.'],
      ['tautology', 'noun', 'saying the same thing twice in different words', '"Free gift" is a ___, since every gift is free.'],
      ['corroborate', 'verb', 'to support a claim with further evidence', 'Two neighbours were able to ___ her account of that night.'],
      ['obfuscate', 'verb', 'to make something deliberately hard to understand', 'The contract used forty pages of jargon to ___ one simple fee.'],
      ['tendentious', 'adjective', 'promoting a particular viewpoint; biased', 'It was sold as neutral history, but the ___ book blamed one side for everything.'],
      ['axiomatic', 'adjective', 'so obviously true it needs no proof', 'Among sailors it is ___ that you respect the weather.'],
    ]),
    v('v3', 'Time and change', [
      ['ephemeral', 'adjective', 'lasting only a very short time', 'Cherry blossom is loved because it is ___, gone within about a week.'],
      ['inexorable', 'adjective', 'impossible to stop or prevent', 'Nothing they built could halt the ___ advance of the glacier.'],
      ['nascent', 'adjective', 'just beginning to develop', 'In 1995 online shopping was a ___ industry with few believers.'],
      ['inveterate', 'adjective', 'having a long-established habit', 'An ___ gambler, he bet on which raindrop would reach the sill first.'],
      ['anachronism', 'noun', 'something placed in the wrong period of time', 'The wristwatch on the Roman soldier was a glaring ___.'],
      ['moribund', 'adjective', 'close to death or collapse', 'New owners poured money into the ___ steelworks, but it closed within a year.'],
      ['vestigial', 'adjective', 'left over from an earlier stage and no longer useful', 'Some snakes still carry ___ leg bones.'],
      ['abate', 'verb', 'to become less intense', 'They waited in the harbour for the storm to ___.'],
    ]),
    v('v4', 'Words with a past', [
      ['laconic', 'adjective', 'using very few words, like the Spartans of Laconia', 'Threatened with what would happen "if" they lost, the Spartans sent a ___ reply: "If."'],
      ['draconian', 'adjective', 'extremely harsh, like the laws of Draco of Athens', 'A month\'s ban for one late library book seems ___.'],
      ['pyrrhic', 'adjective', 'won at a ruinous cost, like the battles of King Pyrrhus', 'They won the lawsuit, but the legal bills made it a ___ victory.'],
      ['quixotic', 'adjective', 'idealistic and hopelessly impractical, like Don Quixote', 'He set out on a ___ campaign to ban email.'],
      ['stentorian', 'adjective', 'extremely loud, like the Greek herald Stentor', 'The sergeant\'s ___ voice carried across the whole parade ground.'],
      ['mercurial', 'adjective', 'changing mood suddenly, like the quick god Mercury', 'Staff learned to check the ___ director\'s mood before knocking.'],
      ['byzantine', 'adjective', 'excessively complicated, like the court of Byzantium', 'Getting the permit meant a ___ process of nine offices and four stamps.'],
      ['halcyon', 'adjective', 'happy and peaceful, from a mythical bird said to calm the sea', 'They looked back on the ___ days before the war.'],
    ]),
  ];

  const history = [
    h('h1', 'The ancient world', [
      ['The Great Pyramid of Giza was built as the tomb of which pharaoh?', 'Khufu', ['Tutankhamun', 'Ramesses II', 'Cleopatra'], 'Khufu\'s pyramid was finished around 2560 BC and stayed the tallest human-made structure on Earth for more than 3,800 years.', -2560, 'Great Pyramid completed'],
      ['Which king of Babylon issued one of the earliest great written law codes?', 'Hammurabi', ['Nebuchadnezzar II', 'Cyrus the Great', 'Gilgamesh'], 'Hammurabi\'s code, from around 1750 BC, lists roughly 280 laws on a stone pillar, including "an eye for an eye".', -1750, 'Code of Hammurabi'],
      ['At which naval battle did the Greeks defeat the fleet of Xerxes?', 'Salamis', ['Actium', 'Marathon', 'Thermopylae'], 'In 480 BC the Athenian Themistocles lured the larger Persian fleet into the narrow straits at Salamis, where its size became a handicap.', -480, 'Battle of Salamis'],
      ['Which philosopher tutored the young Alexander the Great?', 'Aristotle', ['Socrates', 'Plato', 'Epicurus'], 'Philip II of Macedon hired Aristotle around 343 BC. Alexander was about 13, and would rule an empire reaching India before dying at 32.', -343, 'Aristotle begins tutoring Alexander'],
      ['Who first unified China and took the title of emperor?', 'Qin Shi Huang', ['Kublai Khan', 'Confucius', 'Emperor Wu of Han'], 'The king of Qin conquered the last rival state in 221 BC. He standardised writing, weights and coins, and was buried near the Terracotta Army.', -221, 'China unified under Qin'],
      ['Which Carthaginian general crossed the Alps with war elephants?', 'Hannibal', ['Scipio Africanus', 'Hamilcar Barca', 'Spartacus'], 'Hannibal crossed in 218 BC during the Second Punic War. He won battle after battle in Italy, but never took Rome.', -218, 'Hannibal crosses the Alps'],
      ['Julius Caesar started a civil war by leading his army across which river?', 'The Rubicon', ['The Tiber', 'The Rhine', 'The Danube'], 'Generals were forbidden to bring troops over the Rubicon into Italy. Caesar did it in 49 BC, and the phrase still means passing the point of no return.', -49, 'Caesar crosses the Rubicon'],
      ['The eruption of which volcano buried Pompeii?', 'Vesuvius', ['Etna', 'Stromboli', 'Santorini'], 'Vesuvius erupted in AD 79, burying Pompeii and Herculaneum. Pliny the Younger watched from across the bay and left an eyewitness account.', 79, 'Vesuvius buries Pompeii'],
    ]),
    h('h2', 'Medieval to Renaissance', [
      ['Who won the Battle of Hastings?', 'William of Normandy', ['Harold Godwinson', 'Harald Hardrada', 'Alfred the Great'], 'In 1066 William defeated Harold Godwinson and became king. Norman rule filled English with French words such as beef, justice and government.', 1066, 'Battle of Hastings'],
      ['What name was given to Temüjin when he united the Mongol tribes?', 'Genghis Khan', ['Kublai Khan', 'Attila', 'Tamerlane'], 'Temüjin was proclaimed Genghis Khan in 1206. Under his heirs the Mongol Empire became the largest connected land empire in history.', 1206, 'Genghis Khan unites the Mongols'],
      ['Which English king was forced to accept Magna Carta?', 'King John', ['Henry VIII', 'Richard I', 'Edward I'], 'Rebel barons made John seal Magna Carta at Runnymede in 1215. Its lasting idea was that even a king is subject to the law.', 1215, 'Magna Carta sealed'],
      ['Mansa Musa, famous for his vast wealth in gold, ruled which empire?', 'Mali', ['Songhai', 'Aksum', 'Great Zimbabwe'], 'On his pilgrimage to Mecca in 1324, Mansa Musa gave away so much gold in Cairo that its value there reportedly fell for years.', 1324, 'Mansa Musa\'s pilgrimage'],
      ['Which disease is generally held responsible for the Black Death?', 'Plague', ['Smallpox', 'Cholera', 'Typhus'], 'The plague reached Europe in 1347 and killed perhaps a third to a half of its people in a few years. The labour shortage helped weaken serfdom.', 1347, 'Black Death reaches Europe'],
      ['Which empire captured Constantinople in 1453?', 'The Ottoman Empire', ['The Mongol Empire', 'The Persian Empire', 'The Venetian Republic'], 'Mehmed II, aged 21, broke the city\'s ancient walls with giant cannon. It ended the Byzantine Empire, the last remnant of Rome.', 1453, 'Fall of Constantinople'],
      ['Who introduced printing with movable metal type to Europe?', 'Johannes Gutenberg', ['William Caxton', 'Leonardo da Vinci', 'Aldus Manutius'], 'Gutenberg\'s Bible was finished in Mainz around 1455. Movable type already existed in East Asia, but his system made cheap books possible in Europe.', 1455, 'Gutenberg Bible printed'],
      ['Whose Ninety-five Theses set off the Protestant Reformation?', 'Martin Luther', ['John Calvin', 'Erasmus', 'Henry VIII'], 'In 1517 Luther attacked the sale of indulgences, which promised to reduce punishment for sin. Printing spread his words across Germany.', 1517, 'Luther\'s Ninety-five Theses'],
    ]),
    h('h3', 'The age of revolutions', [
      ['James Watt transformed industry by greatly improving which machine?', 'The steam engine', ['The spinning jenny', 'The power loom', 'The telegraph'], 'Watt did not invent the steam engine. His separate condenser, patented in 1769, made it waste far less fuel.', 1769, 'Watt patents his condenser'],
      ['Who was the main author of the American Declaration of Independence?', 'Thomas Jefferson', ['George Washington', 'Benjamin Franklin', 'James Madison'], 'Jefferson wrote the draft and Congress adopted the edited text on 4 July 1776. He enslaved hundreds of people while writing that all men are created equal.', 1776, 'Declaration of Independence'],
      ['The storming of which fortress became the symbol of the French Revolution?', 'The Bastille', ['Versailles', 'The Tuileries', 'The Conciergerie'], 'Parisians stormed it on 14 July 1789, mostly to get gunpowder. Only seven prisoners were inside.', 1789, 'Storming of the Bastille'],
      ['Which country was founded after enslaved people overthrew colonial rule?', 'Haiti', ['Cuba', 'Jamaica', 'Brazil'], 'The revolt began in 1791, and Toussaint Louverture became its great leader. Haiti declared independence from France in 1804.', 1804, 'Haitian independence'],
      ['Where was Napoleon finally defeated?', 'Waterloo', ['Austerlitz', 'Leipzig', 'Trafalgar'], 'In 1815 Wellington\'s allied army held on until Blücher\'s Prussians arrived. Napoleon was exiled to Saint Helena, where he died.', 1815, 'Battle of Waterloo'],
      ['Which leader is known as "The Liberator" of much of South America?', 'Simón Bolívar', ['José de San Martín', 'Bernardo O\'Higgins', 'Miguel Hidalgo'], 'Bolívar\'s victory at Boyacá in 1819 opened the way to independence for what is now Colombia. Bolivia is named after him.', 1819, 'Battle of Boyacá'],
      ['Who wrote The Communist Manifesto with Friedrich Engels?', 'Karl Marx', ['Vladimir Lenin', 'Mikhail Bakunin', 'Pierre-Joseph Proudhon'], 'It was published in February 1848, just as revolutions broke out across Europe, though it had little influence on them.', 1848, 'The Communist Manifesto'],
      ['Which event restored imperial rule in Japan and began rapid modernisation?', 'The Meiji Restoration', ['The Boxer Rebellion', 'The Tokugawa shogunate', 'The Taiping Rebellion'], 'In 1868 the last shogunate fell. Within about forty years Japan had built an industrial economy and beaten Russia in a war.', 1868, 'Meiji Restoration'],
    ]),
    h('h4', 'The twentieth century', [
      ['The assassination of which archduke triggered the First World War?', 'Franz Ferdinand', ['Franz Joseph', 'Wilhelm II', 'Maximilian'], 'Gavrilo Princip shot the heir to Austria-Hungary in Sarajevo in June 1914. Within about six weeks alliances had pulled most of Europe\'s great powers into war.', 1914, 'Assassination in Sarajevo'],
      ['Which party seized power in Russia in the October Revolution?', 'The Bolsheviks', ['The Mensheviks', 'The Kadets', 'The Decembrists'], 'Lenin\'s Bolsheviks overthrew the Provisional Government in 1917. The tsar had already abdicated that spring, before they took power.', 1917, 'October Revolution'],
      ['The crash of which stock market in 1929 is linked to the Great Depression?', 'Wall Street', ['London', 'Paris', 'Berlin'], 'Prices collapsed in October 1929. Bank failures and falling trade then turned a crash into a worldwide depression.', 1929, 'Wall Street Crash'],
      ['The D-Day landings took place in which region of France?', 'Normandy', ['Brittany', 'Provence', 'Alsace'], 'On 6 June 1944 more than 150,000 Allied troops landed. It remains the largest seaborne invasion in history.', 1944, 'D-Day'],
      ['The partition of British India created which two independent states?', 'India and Pakistan', ['India and Bangladesh', 'India and Nepal', 'Pakistan and Burma'], 'Partition in August 1947 displaced some 12 to 15 million people. Bangladesh, first part of Pakistan, became independent in 1971.', 1947, 'Partition of India'],
      ['Soviet missiles in which country brought the world close to nuclear war?', 'Cuba', ['Turkey', 'East Germany', 'Vietnam'], 'The standoff lasted thirteen days in October 1962. Khrushchev withdrew the missiles, and Kennedy secretly agreed to remove US ones from Turkey.', 1962, 'Cuban Missile Crisis'],
      ['In which year did the Berlin Wall fall?', '1989', ['1979', '1985', '1991'], 'On 9 November 1989 an official mistakenly announced that new travel rules applied immediately. Crowds gathered and the guards opened the gates.', 1989, 'Berlin Wall falls'],
      ['Who became South Africa\'s first Black president?', 'Nelson Mandela', ['Desmond Tutu', 'Thabo Mbeki', 'Steve Biko'], 'Mandela spent 27 years in prison and won the country\'s first fully democratic election in 1994.', 1994, 'Mandela elected president'],
    ]),
  ];

  const api = { vocab, history };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Content = api;
})(typeof self !== 'undefined' ? self : this);
