const CLASS_2026_11_25 = {
  date: "2026-11-25",
  grammar: [
    { id:"quant", title:"Quantifiers: all, every, each, both",
      explain:`
<section><h3>all / every / each</h3>
<dl class="pairs">
<dt>all</dt><dd>+ plural or uncountable<i><b>all</b> students · <b>all</b> the water</i></dd>
<dt>every</dt><dd>+ singular: the whole group<i><b>every</b> student</i></dd>
<dt>each</dt><dd>+ singular: one by one<i><b>each</b> student got a book</i></dd>
</dl>
<p class="exs"><b>Almost all</b> plants need light.</p>
<p class="exs no">Almost every plants need light. ✗</p></section>
<section><h3>both / either / neither</h3>
<dl class="pairs">
<dt>both</dt><dd>the two<i><b>Both</b> answers are correct.</i></dd>
<dt>either</dt><dd>one or the other<i>You can take <b>either</b> bus.</i></dd>
<dt>neither</dt><dd>not one and not the other<i><b>Neither</b> answer is correct.</i></dd>
</dl></section>
<section><h3>much / many / a lot of</h3>
<dl class="pairs">
<dt>many</dt><dd>+ plural<i><b>many</b> books</i></dd>
<dt>much</dt><dd>+ uncountable<i><b>much</b> time</i></dd>
<dt>a lot of</dt><dd>both<i><b>a lot of</b> books · <b>a lot of</b> time</i></dd>
</dl></section>
<section><h3>a few / a little</h3>
<dl class="pairs">
<dt>a few</dt><dd>some (plural)<i><b>a few</b> friends</i></dd>
<dt>a little</dt><dd>some (uncountable)<i><b>a little</b> sugar</i></dd>
<dt>few / little</dt><dd>not enough<i>Very <b>few</b> people came.</i></dd>
</dl></section>
<section><h3>no / none</h3>
<p class="exs">There's <b>no</b> milk. · <b>None</b> of the shops were open.</p></section>`,
      items:[
        {"type":"mc","q":"___ student in the class passed the exam.","o":["Every","All","Both","Many"],"h":"Singular noun: student.","e":"<b>Every</b> + singular."},
        {"type":"mc","q":"___ the shops were closed on Sunday.","o":["All","Every","Each","Much"],"h":"Plural noun with 'the'.","e":"<b>All</b> the + plural."},
        {"type":"mc","q":"The teacher gave ___ student a different text.","o":["each","all","both","many"],"h":"One by one, singular noun.","e":"<b>each</b> + singular."},
        {"type":"mc","q":"Almost ___ plants need sunlight to grow.","o":["all","every","each","much"],"h":"Plural noun: plants.","e":"almost <b>all</b> + plural."},
        {"type":"mc","q":"___ my parents work in a hospital.","o":["Both","Either","Every","Neither"],"h":"The two of them.","e":"<b>Both</b> my parents."},
        {"type":"mc","q":"You can sit on ___ side. It doesn't matter.","o":["either","both","neither","all"],"h":"One or the other.","e":"<b>either</b> side."},
        {"type":"mc","q":"___ of my friends came to the party. I was alone!","o":["None","No","Any","All"],"h":"Not one, + of.","e":"<b>None</b> of."},
        {"type":"mc","q":"There isn't ___ time left.","o":["much","many","few","a few"],"h":"Uncountable: time.","e":"<b>much</b> + uncountable."},
        {"type":"mc","q":"How ___ people live in your city?","o":["many","much","few","little"],"h":"Plural: people.","e":"<b>many</b> + plural."},
        {"type":"mc","q":"I've got ___ friends in London, so I'm not lonely there.","o":["a few","few","a little","little"],"h":"Some, plural, positive.","e":"<b>a few</b> = some."},
        {"type":"mc","q":"There's very ___ milk left. Can you buy some?","o":["little","few","a few","many"],"h":"Not enough, uncountable.","e":"very <b>little</b> + uncountable."},
        {"type":"mc","q":"Very ___ people know the answer. It's really difficult.","o":["few","little","a few","much"],"h":"Not enough, plural.","e":"very <b>few</b> + plural."},
        {"type":"mc","q":"There's ___ coffee in the jar. It's empty.","o":["no","none","any","nothing"],"h":"Before a noun: zero.","e":"<b>no</b> + noun."},
        {"type":"mc","q":"___ answer is correct. They're both wrong.","o":["Neither","Either","Both","None"],"h":"Not one and not the other.","e":"<b>Neither</b> + singular."},
        {"type":"mc","q":"We spent ___ the money on the first day.","o":["all","every","each","both"],"h":"Uncountable: money.","e":"<b>all</b> the money."},
        {"type":"mc","q":"Which sentence is correct?","o":["Each child has a name tag.","Each children has a name tag.","Each child have a name tag.","Every children has a name tag."],"h":"each / every + singular noun + singular verb.","e":"<b>Each child has</b>…"}
      ]},
    { id:"ref", title:"Reference words: it, this, the other",
      explain:`
<section><h3>What are they?</h3>
<p>Words that point back to something already mentioned.</p>
<p>They stop us repeating the same noun.</p>
<p class="exs">I bought a new phone. <b>It</b> was cheap.</p></section>
<section><h3>it / them</h3>
<dl class="pairs">
<dt>it</dt><dd>one thing<i>I found the key and gave <b>it</b> to her.</i></dd>
<dt>them</dt><dd>more than one<i>I found the keys and gave <b>them</b> to her.</i></dd>
</dl>
<p>Verbs like <b>use, take, give, move</b> need an object.</p>
<p class="exs">Water the plant and move <b>it</b> to the window.</p></section>
<section><h3>this / these / that / those</h3>
<dl class="pairs">
<dt>this</dt><dd>one thing or idea<i><b>This</b> problem is serious.</i></dd>
<dt>these</dt><dd>more than one<i><b>These</b> shoes are new.</i></dd>
<dt>that / those</dt><dd>further away or in the past<i><b>Those</b> days were fun.</i></dd>
</dl>
<p><b>This</b> can refer to the whole last sentence.</p>
<p class="exs">Prices went up. <b>This</b> made people angry.</p></section>
<section><h3>other / another / the other</h3>
<dl class="pairs">
<dt>another</dt><dd>one more (singular)<i>Can I have <b>another</b> biscuit?</i></dd>
<dt>other</dt><dd>+ plural<i><b>other</b> people</i></dd>
<dt>the other</dt><dd>the second of two<i>One shoe is here. Where's <b>the other</b> one?</i></dd>
<dt>others</dt><dd>without a noun<i>Some people agreed. <b>Others</b> didn't.</i></dd>
</dl></section>
<section><h3>one / ones</h3>
<p class="exs">I don't like the red shirt. I prefer the blue <b>one</b>.</p>
<p class="exs">These shoes are old. I need new <b>ones</b>.</p></section>`,
      items:[
        {"type":"mc","q":"I've lost my phone. Have you seen ___?","o":["it","them","these","its"],"h":"One thing.","e":"<b>it</b> = the phone."},
        {"type":"mc","q":"These apples are delicious. Where did you buy ___?","o":["them","it","this","they"],"h":"More than one, object.","e":"<b>them</b> = the apples."},
        {"type":"mc","q":"Prices went up again. ___ made a lot of people angry.","o":["This","These","Those","They"],"h":"It refers to the whole last sentence.","e":"<b>This</b> = the fact that prices went up."},
        {"type":"mc","q":"I love ___ shoes you're wearing. Are they new?","o":["those","that","this","it"],"h":"Plural.","e":"<b>those</b> + plural."},
        {"type":"mc","q":"Can I have ___ piece of cake? It's delicious.","o":["another","other","the other","others"],"h":"One more, singular.","e":"<b>another</b> = one more."},
        {"type":"mc","q":"I've got two brothers. One lives in Madrid and ___ lives in Paris.","o":["the other","another","other","others"],"h":"The second of two.","e":"<b>the other</b> = the second one."},
        {"type":"mc","q":"Some students walk to school. ___ take the bus.","o":["Others","Other","Another","The other"],"h":"No noun after the gap.","e":"<b>Others</b> = other students."},
        {"type":"mc","q":"Are there any ___ questions?","o":["other","another","others","an other"],"h":"+ plural noun.","e":"<b>other</b> + plural."},
        {"type":"mc","q":"I don't like this jacket. Can I try the black ___?","o":["one","ones","it","them"],"h":"Singular, to avoid repeating 'jacket'.","e":"the black <b>one</b>."},
        {"type":"mc","q":"My trainers are worn out. I need new ___.","o":["ones","one","it","them"],"h":"Plural, to avoid repeating 'trainers'.","e":"new <b>ones</b>."},
        {"type":"mc","q":"The plant needs water. Please water ___ every day.","o":["it","them","its","these"],"h":"One thing, object.","e":"<b>it</b> = the plant."},
        {"type":"mc","q":"Pollution is a big problem in cities. ___ problem affects millions of people.","o":["This","These","Those","It"],"h":"Singular noun after the gap.","e":"<b>This</b> problem."},
        {"type":"mc","q":"We visited two museums. ___ were amazing.","o":["Both","Either","This","It"],"h":"The two of them.","e":"<b>Both</b> were amazing."},
        {"type":"mc","q":"The teacher read the essays and gave ___ back on Monday.","o":["them","it","these","they"],"h":"More than one, object.","e":"<b>them</b> = the essays."},
        {"type":"mc","q":"I found a cat in the street and took ___ home.","o":["it","them","its","they"],"h":"One animal, object.","e":"<b>it</b> = the cat."},
        {"type":"mc","q":"There were three cakes. I ate one and my brother ate ___ two.","o":["the other","another","others","other"],"h":"The rest of a known group.","e":"<b>the other</b> two."}
      ]},
    { id:"cond", title:"Conditionals",
      explain:`
<section><h3>Zero conditional</h3>
<p>Things that are always true.</p>
<p class="exs">If you heat ice, it <b>melts</b>.</p></section>
<section><h3>First conditional</h3>
<p>A real possibility in the future.</p>
<p class="exs">If it <b>rains</b>, we<b>'ll stay</b> at home.</p>
<p>if + present → will + verb</p></section>
<section><h3>Second conditional</h3>
<p>Imaginary or unlikely situations now.</p>
<p class="exs">If I <b>won</b> the lottery, I<b>'d travel</b> the world.</p>
<p>if + past → would + verb</p>
<p class="exs">If I <b>were</b> you, I'd go.</p></section>
<section><h3>Third conditional</h3>
<p>The past, imagined differently. It didn't happen.</p>
<p class="exs">If I <b>had studied</b>, I <b>would have passed</b>.</p>
<p>if + had + participle → would have + participle</p></section>
<section><h3>Without "if" (formal)</h3>
<dl class="pairs">
<dt>Should</dt><dd>= if (first)<i><b>Should</b> you need help, call me.</i></dd>
<dt>Were</dt><dd>= if (second)<i><b>Were</b> I rich, I'd buy a boat.</i></dd>
<dt>Had</dt><dd>= if (third)<i><b>Had</b> I known, I would have called.</i></dd>
</dl></section>
<section><h3>Other words</h3>
<dl class="pairs">
<dt>unless</dt><dd>= if not<i><b>Unless</b> you hurry, you'll miss it.</i></dd>
<dt>as long as</dt><dd>= only if<i>You can go <b>as long as</b> you call me.</i></dd>
<dt>in case</dt><dd>to be ready<i>Take a coat <b>in case</b> it gets cold.</i></dd>
</dl></section>`,
      items:[
        {"type":"mc","q":"If you heat water to 100°C, it ___.","o":["boils","boiled","boiling","has boiled"],"h":"Always true: zero conditional.","e":"If + present, <b>present</b>."},
        {"type":"mc","q":"If it ___ tomorrow, we'll stay at home.","o":["rains","will rain","rained","would rain"],"h":"First conditional: if + ?","e":"if + <b>present</b>, will…"},
        {"type":"mc","q":"If I won the lottery, I ___ a house by the sea.","o":["would buy","will buy","bought","buy"],"h":"Second conditional.","e":"if + past, <b>would</b> + verb."},
        {"type":"mc","q":"If I ___ you, I'd tell her the truth.","o":["were","am","will be","been"],"h":"Advice: If I ___ you…","e":"If I <b>were</b> you."},
        {"type":"mc","q":"If she had studied, she ___ the exam.","o":["would have passed","would pass","will pass","passed"],"h":"Third conditional.","e":"<b>would have</b> + participle."},
        {"type":"mc","q":"___ you need any help, please call reception.","o":["Should","Would","Had","Were"],"h":"= If you need…","e":"<b>Should</b> you need… = If you need…"},
        {"type":"mc","q":"___ I known about the party, I would have come.","o":["Had","Should","Were","Would"],"h":"= If I had known…","e":"<b>Had</b> I known… = If I had known…"},
        {"type":"mc","q":"___ I in your position, I would accept the offer.","o":["Were","Was","Should","Had"],"h":"= If I were…","e":"<b>Were</b> I… = If I were…"},
        {"type":"mc","q":"You won't get a table ___ you book in advance.","o":["unless","if","in case","as long as"],"h":"= if you don't book.","e":"<b>unless</b> = if not."},
        {"type":"mc","q":"Take an umbrella ___ it rains.","o":["in case","unless","as long as","if not"],"h":"To be ready for rain.","e":"<b>in case</b>."},
        {"type":"mc","q":"You can stay out late ___ you text me.","o":["as long as","unless","in case","otherwise"],"h":"= only if.","e":"<b>as long as</b> = only if."},
        {"type":"mc","q":"If he ___ earlier, he wouldn't have missed the train.","o":["had left","left","would leave","has left"],"h":"Third conditional: if + ?","e":"if + <b>had</b> + participle."},
        {"type":"mc","q":"What would you do if you ___ a wallet in the street?","o":["found","find","will find","had find"],"h":"Second conditional: if + ?","e":"if + <b>past</b>."},
        {"type":"mc","q":"If you don't water plants, they ___.","o":["die","would die","died","had died"],"h":"Always true.","e":"Zero conditional: present + <b>present</b>."},
        {"type":"mc","q":"Should the weather ___ bad, the concert will move indoors.","o":["be","is","was","being"],"h":"Should + base verb.","e":"Should … <b>be</b>."},
        {"type":"mc","q":"Which sentence is correct?","o":["If I had more time, I would learn Japanese.","If I would have more time, I would learn Japanese.","If I have more time, I would learn Japanese.","If I had more time, I will learn Japanese."],"h":"Second conditional: if + past, would + verb.","e":"If I <b>had</b>…, I <b>would</b>…"}
      ]},
    { id:"rel", title:"Relative clauses",
      explain:`
<section><h3>Defining</h3>
<p>Says WHICH person or thing.</p>
<p class="exs">The girl <b>who sits next to me</b> is Italian.</p>
<ul><li>No commas.</li><li>You can use <b>that</b>.</li><li>Object? You can drop the pronoun:<br><i>The film (that) we saw was great.</i></li></ul></section>
<section><h3>Non-defining</h3>
<p>Extra information.</p>
<p class="exs">My sister, <b>who lives in Paris</b>, is a nurse.</p>
<ul><li>Always between commas.</li><li>Never <b>that</b>.</li><li>Never drop the pronoun.</li></ul></section>
<section><h3>Which pronoun?</h3>
<dl class="pairs">
<dt>who</dt><dd>people<i>the man who called</i></dd>
<dt>which</dt><dd>things, animals<i>the bike which I bought</i></dd>
<dt>that</dt><dd>people or things · defining only<i>the book that you lent me</i></dd>
<dt>whose</dt><dd>possession<i>the girl whose phone was stolen</i></dd>
<dt>where</dt><dd>places<i>the town where I grew up</i></dd>
<dt>when</dt><dd>times<i>the day when we met</i></dd>
<dt>whom</dt><dd>people after a preposition<i>the people to whom I spoke</i></dd>
</dl></section>
<section><h3>which = the whole idea</h3>
<p>It can refer to everything before it.</p>
<p class="exs">He failed the exam, <b>which</b> surprised everyone.</p>
<p>Always after a comma.</p></section>
<section><h3>With prepositions</h3>
<p class="exs">the house (which) I live <b>in</b> → informal</p>
<p class="exs">the house <b>in which</b> I live → formal</p>
<p class="exs">30 students, <b>most of whom</b> were Italian</p></section>`,
      items:[
        {"type":"mc","q":"The woman ___ helped me was really kind.","o":["who","which","whose","where"],"h":"A person.","e":"<b>who</b> for people."},
        {"type":"mc","q":"This is the restaurant ___ we had our first date.","o":["where","which","who","whose"],"h":"A place + full clause.","e":"<b>where</b>."},
        {"type":"mc","q":"I have a friend ___ father is a famous chef.","o":["whose","who","who's","which"],"h":"The father belongs to the friend.","e":"<b>whose</b> father."},
        {"type":"mc","q":"My bike, ___ I bought second-hand, is very fast.","o":["which","that","what","who"],"h":"Commas + thing.","e":"Non-defining → <b>which</b>."},
        {"type":"mc","q":"He forgot to call his mum, ___ upset her a lot.","o":["which","that","what","it"],"h":"The relative refers to the whole first idea.","e":"Whole-clause <b>which</b>."},
        {"type":"mc","q":"The bus broke down, ___ meant we arrived two hours late.","o":["which","that","what","so"],"h":"Comma + refers to the whole event.","e":"<b>which</b> meant…"},
        {"type":"mc","q":"She has written four novels, two of ___ have won prizes.","o":["which","them","that","whom"],"h":"Preposition + ? for things.","e":"two of <b>which</b>."},
        {"type":"mc","q":"I'll never forget the day ___ I passed my driving test.","o":["when","which","where","whose"],"h":"Time.","e":"the day <b>when</b>."},
        {"type":"mc","q":"The people ___ we spoke to were very helpful.","o":["who","whose","which","what"],"h":"People, defining clause.","e":"<b>who</b> (also: that, whom)."},
        {"type":"mc","q":"The library has thousands of books, most of ___ are in English.","o":["which","whom","them","that"],"h":"most of + ? for things.","e":"most of <b>which</b>."},
        {"type":"mc","q":"The man ___ lives next door is a firefighter.","o":["who","which","whose","where"],"h":"A person, no commas.","e":"<b>who / that</b>."},
        {"type":"mc","q":"That's the shop ___ I bought my trainers.","o":["where","which","who","whose"],"h":"A place.","e":"<b>where</b>."},
        {"type":"mc","q":"I met a girl ___ brother plays for Barcelona.","o":["whose","who","who's","which"],"h":"Possession.","e":"<b>whose</b>."},
        {"type":"mc","q":"Our flight was cancelled, ___ was really annoying.","o":["which","that","what","who"],"h":"Refers to the whole previous idea.","e":"<b>which</b>."},
        {"type":"mc","q":"Paris, ___ is the capital of France, is visited by millions.","o":["which","that","what","where"],"h":"Commas + thing.","e":"<b>which</b> (never 'that' with commas)."},
        {"type":"mc","q":"The phone takes only an hour to charge, ___ is very convenient.","o":["which","that","what","it"],"h":"Comment on the whole idea.","e":"<b>which</b>."},
        {"type":"mc","q":"There were 30 students, most of ___ came from Italy.","o":["whom","who","them","which"],"h":"Preposition + people.","e":"most of <b>whom</b>."},
        {"type":"mc","q":"2020 was the year in ___ everything changed.","o":["which","that","when","what"],"h":"Preposition + ? (thing).","e":"in <b>which</b>."},
        {"type":"mc","q":"She missed the last bus, ___ meant she had to walk home.","o":["which","that","what","so"],"h":"A relative that refers to the whole first part of the sentence.","e":"<b>which</b> = the fact that she missed the bus."},
        {"type":"mc","q":"The concert was cancelled, ___ disappointed thousands of fans.","o":["which","that","what","it"],"h":"After a comma, referring to the whole event.","e":"<b>which</b>. <i>That</i> can't follow a comma."}
      ]},
    { id:"pass", title:"The passive",
      explain:`
<section><h3>When?</h3>
<ul><li>The action is more important than the person.</li><li>We don't know who did it.</li></ul></section>
<section><h3>be + past participle</h3>
<dl class="pairs">
<dt>present</dt><dd>is / are <b>made</b></dd>
<dt>present cont.</dt><dd>is / are <b>being made</b></dd>
<dt>past</dt><dd>was / were <b>made</b></dd>
<dt>past cont.</dt><dd>was / were <b>being made</b></dd>
<dt>present perfect</dt><dd>has / have <b>been made</b></dd>
<dt>past perfect</dt><dd>had <b>been made</b></dd>
<dt>future</dt><dd>will <b>be made</b></dd>
<dt>modals</dt><dd>can / must <b>be made</b></dd>
</dl>
<p>Who did it? Add <b>by</b>.</p>
<p class="exs">The book was written <b>by</b> a teenager.</p></section>
<section><h3>It is said that…</h3>
<p>With: say, believe, think, expect, know.</p>
<p class="exs"><b>It is said that</b> he is rich.</p>
<p class="exs"><b>He is said to be</b> rich. → now</p>
<p class="exs"><b>He is said to have earned</b> millions. → past</p></section>
<section><h3>have something done</h3>
<p>Someone else does it for you.</p>
<p class="exs">I <b>had my hair cut</b>.</p></section>
<section><h3>Fixed passives</h3>
<ul><li>be born</li><li>be made of</li><li>be supposed to</li><li>be knocked out of (a competition)</li></ul></section>`,
      items:[
        {"type":"mc","q":"English ___ spoken all over the world.","o":["is","are","has","does"],"h":"Singular subject, present.","e":"<b>is</b> spoken."},
        {"type":"mc","q":"The castle was ___ in the 12th century.","o":["built","build","building","builded"],"h":"Past participle.","e":"was <b>built</b>."},
        {"type":"mc","q":"The results will ___ announced on Friday.","o":["be","been","being","is"],"h":"will + ?","e":"will <b>be</b> announced."},
        {"type":"mc","q":"It is ___ that the new park will open in May.","o":["expected","expecting","expect","expects"],"h":"It is + past participle + that.","e":"It is <b>expected</b> that."},
        {"type":"mc","q":"My bike has ___ stolen!","o":["been","be","being","was"],"h":"has + ? + past participle.","e":"has <b>been</b> stolen."},
        {"type":"mc","q":"It is widely ___ that exercise improves your mood.","o":["believed","believing","belief","believe"],"h":"Reporting verb in the passive.","e":"It is widely <b>believed</b>."},
        {"type":"mc","q":"Spain were ___ out of the tournament in the semi-final.","o":["knocked","beaten","lost","pushed"],"h":"Fixed phrase: be ___ out of a competition.","e":"be <b>knocked out of</b> = be eliminated."},
        {"type":"mc","q":"The singer is thought ___ millions from her last tour.","o":["to have earned","to earn","earning","that she earned"],"h":"is thought + to + PAST action.","e":"is thought <b>to have earned</b> – past."},
        {"type":"mc","q":"Students ___ supposed to switch off their phones in class.","o":["are","have","do","get"],"h":"be supposed to.","e":"are <b>supposed</b> to."},
        {"type":"mc","q":"The road ___ repaired since last winter.","o":["hasn't been","wasn't","isn't being","didn't"],"h":"'since' → present perfect.","e":"<b>hasn't been</b> repaired since…"},
        {"type":"mc","q":"This cake ___ made by my grandmother yesterday.","o":["was","has","is","did"],"h":"Past passive.","e":"<b>was</b> made."},
        {"type":"mc","q":"Cars ___ made in this factory since 1970.","o":["have been","were","are","had"],"h":"since → present perfect: ___ been made.","e":"<b>have</b> been made."},
        {"type":"mc","q":"The winner will ___ given a prize of €500.","o":["be","been","being","is"],"h":"will + ?","e":"will <b>be</b> given."},
        {"type":"mc","q":"It ___ said that the house is haunted.","o":["is","has","does","says"],"h":"Impersonal passive, present.","e":"It <b>is</b> said that."},
        {"type":"mc","q":"The roads are ___ cleaned right now, so you can't park here.","o":["being","been","be","having"],"h":"Continuous passive.","e":"are <b>being</b> cleaned."},
        {"type":"mc","q":"It ___ predicted that prices will rise next year.","o":["is","has","does","are"],"h":"It ___ predicted that…","e":"It <b>is</b> predicted (also: was / has been)."},
        {"type":"mc","q":"The actor is believed ___ be living in Australia now.","o":["to","that","for","of"],"h":"is believed + ? + infinitive.","e":"is believed <b>to</b> be."},
        {"type":"mc","q":"Our school team was knocked ___ of the cup in the first round.","o":["out","off","down","over"],"h":"be knocked ___ of.","e":"knocked <b>out</b> of."},
        {"type":"mc","q":"It ___ expected that the new metro line will open next spring.","o":["is","has","does","was being"],"h":"It + be + past participle + that.","e":"It <b>is</b> expected that."},
        {"type":"mc","q":"It is ___ that the castle was built by the Romans.","o":["believed","believing","believe","belief"],"h":"Past participle of the verb in brackets.","e":"It is <b>believed</b> that."},
        {"type":"mc","q":"Our team was ___ out of the cup by a much smaller club.","o":["knocked","hit","banned","taken"],"h":"be ___ out of a competition = be eliminated.","e":"be <b>knocked out</b> of."}
      ]},
    { id:"ing", title:"-ing forms",
      explain:`
<section><h3>-ing as a noun</h3>
<p>The -ing form can be the subject of a sentence.</p>
<p class="exs"><b>Reading</b> before bed helps you relax.</p>
<p class="exs"><b>Swimming</b> is good for your back.</p></section>
<section><h3>After prepositions</h3>
<p>After a preposition → always -ing.</p>
<p class="exs">by <b>reading</b> · before <b>leaving</b> · without <b>saying</b> goodbye</p>
<p class="exs">interested in <b>learning</b> · good at <b>drawing</b></p></section>
<section><h3>After some verbs</h3>
<dl class="pairs">
<dt>+ -ing</dt><dd>enjoy, avoid, finish, mind, suggest, keep, consider, risk</dd>
<dt>+ to</dt><dd>want, decide, hope, plan, agree, refuse, promise, manage</dd>
</dl>
<p class="exs">I enjoy <b>cooking</b>. · I decided <b>to cook</b> dinner.</p></section>
<section><h3>-ing for a result</h3>
<p>After a comma, -ing can show the result of the first part.</p>
<p class="exs">The bus broke down, <b>leaving</b> us in the middle of nowhere.</p></section>
<section><h3>make it + adjective + to</h3>
<p class="exs">The noise <b>makes it</b> hard <b>to</b> sleep.</p></section>`,
      items:[
        {"type":"mc","q":"___ in the sea is my favourite thing about summer.","o":["Swimming","Swim","To swimming","Swam"],"h":"The subject of the sentence is an activity.","e":"<b>Swimming</b> is… (-ing as a noun)."},
        {"type":"mc","q":"You can improve your English by ___ films in English.","o":["watching","watch","to watch","watched"],"h":"After a preposition (by).","e":"by <b>watching</b>."},
        {"type":"mc","q":"She left without ___ goodbye.","o":["saying","say","to say","said"],"h":"After a preposition (without).","e":"without <b>saying</b>."},
        {"type":"mc","q":"I'm really interested in ___ Japanese.","o":["learning","learn","to learn","learnt"],"h":"interested in + ?","e":"interested in <b>learning</b>."},
        {"type":"mc","q":"We enjoy ___ to new places.","o":["travelling","to travel","travel","travelled"],"h":"enjoy + ?","e":"enjoy + <b>-ing</b>."},
        {"type":"mc","q":"He decided ___ his job and travel the world.","o":["to leave","leaving","leave","left"],"h":"decide + ?","e":"decide + <b>to</b>."},
        {"type":"mc","q":"The factory closed, ___ hundreds of people without work.","o":["leaving","left","leaves","to leave"],"h":"After a comma, a result of the first part.","e":"…, <b>leaving</b> hundreds of people… (result)."},
        {"type":"mc","q":"Do you mind ___ the window?","o":["opening","to open","open","opened"],"h":"mind + ?","e":"mind + <b>-ing</b>."},
        {"type":"mc","q":"The loud music made ___ impossible to concentrate.","o":["it","that","this","there"],"h":"make ___ + adjective + to.","e":"made <b>it</b> impossible to…"},
        {"type":"mc","q":"Would you consider ___ abroad?","o":["working","to work","work","worked"],"h":"consider + ?","e":"consider + <b>-ing</b>."},
        {"type":"mc","q":"Before ___ the house, check that the windows are closed.","o":["leaving","leave","to leave","left"],"h":"After a preposition (before).","e":"before <b>leaving</b>."},
        {"type":"mc","q":"She managed ___ the exam even though she was ill.","o":["to pass","passing","pass","passed"],"h":"manage + ?","e":"manage + <b>to</b>."},
        {"type":"mc","q":"___ too much sugar is bad for your teeth.","o":["Eating","Eat","Eaten","To eating"],"h":"The subject of the sentence is an activity.","e":"<b>Eating</b> too much sugar is…"},
        {"type":"mc","q":"He's very good at ___ people laugh.","o":["making","make","to make","made"],"h":"good at + ?","e":"good at <b>making</b>."},
        {"type":"mc","q":"It snowed all night, ___ the roads dangerous.","o":["making","made","makes","to make"],"h":"After a comma, a result of the first part.","e":"…, <b>making</b> the roads dangerous."},
        {"type":"mc","q":"They suggested ___ a taxi to the airport.","o":["taking","to take","take","took"],"h":"suggest + ?","e":"suggest + <b>-ing</b>."}
      ]},
    { id:"link", title:"Linkers",
      explain:`
<section><h3>First: what comes after?</h3>
<dl class="pairs">
<dt>clause</dt><dd>subject + verb<i>because <b>it was</b> raining</i></dd>
<dt>noun / -ing</dt><dd><i>because of <b>the rain</b></i></dd>
</dl></section>
<section><h3>Cause</h3>
<dl class="pairs">
<dt>+ clause</dt><dd>because · as · since</dd>
<dt>+ noun</dt><dd>because of · due to · owing to</dd>
</dl>
<p class="exs">We stayed in <b>because</b> it was raining.</p>
<p class="exs">The match was cancelled <b>due to</b> the rain.</p>
<p><b>thanks to</b> = because of, but positive.</p></section>
<section><h3>Contrast</h3>
<dl class="pairs">
<dt>+ clause</dt><dd>although · though · even though</dd>
<dt>+ noun</dt><dd>despite · in spite of</dd>
</dl>
<p class="exs"><b>Although</b> it was cold, we swam.</p>
<p class="exs"><b>Despite</b> the cold, we swam.</p></section>
<section><h3>Two sentences</h3>
<p><b>However, · Nevertheless, · On the other hand,</b></p>
<p>New sentence + comma.</p>
<p class="exs">It was cheap. <b>However,</b> it broke in a week.</p></section>
<section><h3>Result</h3>
<p>so · therefore · as a result</p>
<p class="exs">It was <b>so</b> cold <b>that</b> we stayed in.</p></section>
<section><h3>Purpose</h3>
<dl class="pairs">
<dt>+ verb</dt><dd>to · in order to<i>I left early <b>to</b> catch the bus.</i></dd>
<dt>+ clause</dt><dd>so that<i>I left early <b>so that</b> I could catch the bus.</i></dd>
</dl></section>`,
      items:[
        {"type":"mc","q":"We couldn't play tennis ___ the rain.","o":["because of","because","although","so"],"h":"'the rain' = noun.","e":"<b>because of</b> + noun."},
        {"type":"mc","q":"I went to bed early ___ I was very tired.","o":["because","because of","due to","despite"],"h":"Subject + verb after the gap.","e":"<b>because</b> + clause."},
        {"type":"mc","q":"___ it was expensive, they bought the car.","o":["Although","Despite","Because of","However"],"h":"Contrast + clause.","e":"<b>Although</b> + clause."},
        {"type":"mc","q":"___ the cold, the children played outside all afternoon.","o":["Despite","Although","Because","Even though"],"h":"Contrast + noun.","e":"<b>Despite</b> + noun."},
        {"type":"mc","q":"The museum is closed ___ repairs to the roof.","o":["due to","because","since","although"],"h":"'repairs' = noun.","e":"<b>due to</b> + noun."},
        {"type":"mc","q":"___ to the volunteers, the festival was a huge success.","o":["Thanks","Due","Owing","Because"],"h":"Positive result, and the gap is followed by 'to'.","e":"<b>Thanks to</b> – positive cause."},
        {"type":"mc","q":"The train was delayed ___ a technical problem.","o":["owing to","because","even though","so that"],"h":"'a technical problem' = noun.","e":"<b>owing to</b> + noun."},
        {"type":"mc","q":"In ___ of the noise, I managed to sleep.","o":["spite","despite","although","even"],"h":"In ___ of = despite.","e":"In <b>spite</b> of."},
        {"type":"mc","q":"The hotel was lovely. ___, the food was disappointing.","o":["However","Although","Despite","Because"],"h":"New sentence, contrast, followed by a comma.","e":"<b>However,</b> + new sentence."},
        {"type":"mc","q":"___ he had trained hard, he didn't win the race.","o":["Even though","In spite of","Due to","Because of"],"h":"Clause after the gap.","e":"<b>Even though</b> + clause."},
        {"type":"mc","q":"I didn't go to school yesterday ___ I had a fever.","o":["because","because of","due to","despite"],"h":"Cause + clause.","e":"<b>because / as / since</b>."},
        {"type":"mc","q":"The match was cancelled because ___ the snow.","o":["of","to","for","from"],"h":"because ___ + noun.","e":"because <b>of</b>."},
        {"type":"mc","q":"___ she studied a lot, she failed the exam.","o":["Although","Despite","However","Because of"],"h":"Contrast + clause (one word).","e":"<b>Although / Though</b>."},
        {"type":"mc","q":"The flight was delayed due ___ bad weather.","o":["to","of","for","by"],"h":"due ___ + noun.","e":"due <b>to</b>."},
        {"type":"mc","q":"We enjoyed the trip ___ the long queues.","o":["despite","although","even though","however"],"h":"Contrast + noun (one word).","e":"<b>despite</b>."},
        {"type":"mc","q":"The concert was cancelled ___ to the singer's illness.","o":["due","because","since","thanks"],"h":"Cause + to + noun (negative).","e":"<b>due / owing</b> to."},
        {"type":"mc","q":"In spite ___ feeling nervous, she gave a brilliant speech.","o":["of","to","for","from"],"h":"In spite ___ + -ing.","e":"In spite <b>of</b>."},
        {"type":"mc","q":"The phone is cheap. ___, the battery doesn't last long.","o":["However","Although","Despite","Even though"],"h":"New sentence, contrast, comma.","e":"<b>However</b>,"},
        {"type":"mc","q":"The road was closed ___ to a serious accident.","o":["due","because","since","thanks"],"h":"Which word goes with 'to + noun' for a negative cause?","e":"<b>due to</b> + noun. <i>Thanks to</i> is for positive results."},
        {"type":"mc","q":"The match was postponed ___ to heavy snow.","o":["owing","because","since","despite"],"h":"One word before 'to' that means 'because of'.","e":"<b>due / owing</b> to."}
      ]}
  ],
  phrasal: {
    entries:[
      {"term":"take in","key":"in","m":"absorb; let something enter","ex":"Plants {take in} water through their roots.","ex2":"Trees {take in} a lot of carbon dioxide.","alt":["off","over","out"]},
      {"term":"give out","key":"out","m":"produce and send out (light, heat)","ex":"The sun {gives out} heat and light.","ex2":"This heater {gives out} a lot of heat.","alt":["up","in","over"]},
      {"term":"die out","key":"out","m":"disappear completely","ex":"Many species may {die out} this century.","ex2":"The tradition {died out} years ago.","alt":["up","over","in"]},
      {"term":"cut down","key":"down","m":"cut a tree so it falls","ex":"They {cut down} the old oak tree.","ex2":"Too many forests are being {cut down}.","alt":["off","out","over"]},
      {"term":"build up","key":"up","m":"increase little by little","ex":"Dust {builds up} if you don't clean.","ex2":"Pressure {built up} before the exam.","alt":["on","in","over"]},
      {"term":"come about","key":"about","m":"happen","ex":"How did this change {come about}?","ex2":"The idea {came about} during a walk.","alt":["over","across","in"]},
      {"term":"bring in","key":"in","m":"introduce a new law or rule","ex":"The government {brought in} a new tax.","ex2":"Many countries have {brought in} bans on smoking.","alt":["over","off","along"]},
      {"term":"pay off","key":"off","m":"be successful after a lot of effort","ex":"All her hard work {paid off}.","ex2":"Our training {paid off} in the final.","alt":["up","back","out"]},
      {"term":"hand down","key":"down","m":"give to the younger people in a family","ex":"This ring was {handed down} from my grandmother.","ex2":"Stories were {handed down} from parents to children.","alt":["up","in","off"]},
      {"term":"wear out","key":"out","m":"become old and useless because of use","ex":"My trainers have {worn out}.","ex2":"Cheap shoes {wear out} quickly.","alt":["off","up","over"]},
      {"term":"keep up with","key":"up","m":"go or learn at the same speed","ex":"It's hard to {keep up with} new technology.","ex2":"I walk fast, so she can't {keep up with} me.","alt":["on","out","off"]},
      {"term":"account for","key":"for","m":"be a part of a total; be the reason for","ex":"Tourism {accounts for} 10% of the economy.","ex2":"Bad weather {accounted for} the delay.","alt":["to","of","on"]},
      {"term":"rule out","key":"out","m":"decide that something is not possible","ex":"The police have {ruled out} an accident.","ex2":"We can't {rule out} rain tomorrow.","alt":["off","down","away"]},
      {"term":"run out","key":"out","m":"be used up; have no more left","ex":"Oil will {run out} one day.","ex2":"Time is {running out}.","alt":["off","over","down"]},
      {"term":"grow up","key":"up","m":"become an adult","ex":"I {grew up} in a small village.","ex2":"Kids {grow up} so fast!","alt":["on","out","over"]},
      {"term":"break out","key":"out","m":"start suddenly (a fire, a war)","ex":"A fire {broke out} in the kitchen.","ex2":"War {broke out} in 1939.","alt":["down","up","off"]}
    ],
    items:[
      {"type":"mc","q":"Our lungs ___ oxygen when we breathe.","o":["take in","give out","wear out","rule out"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take in</b> = absorb; let something enter."},
      {"type":"mc","q":"This lamp ___ a warm light.","o":["gives out","takes in","dies out","cuts down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>give out</b> = produce and send out (light, heat)."},
      {"type":"mc","q":"If we don't protect them, tigers could ___.","o":["die out","build up","pay off","take in"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>die out</b> = disappear completely."},
      {"type":"mc","q":"The council wants to ___ the old trees in the park.","o":["cut down","keep up with","account for","grow up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>cut down</b> = cut a tree so it falls."},
      {"type":"mc","q":"Rubbish ___ quickly if nobody takes it away.","o":["builds up","comes about","pays off","rules out"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>build up</b> = increase little by little."},
      {"type":"mc","q":"Nobody knows how the tradition ___.","o":["came about","wore out","ran out","cut down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>come about</b> = happen."},
      {"type":"mc","q":"The school has ___ a new rule about phones.","o":["brought in","died out","grown up","worn out"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>bring in</b> = introduce a new law or rule."},
      {"type":"mc","q":"All those hours of practice really ___.","o":["paid off","broke out","took in","ruled out"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>pay off</b> = be successful after a lot of effort."},
      {"type":"mc","q":"This watch was ___ from my grandfather.","o":["handed down","worn out","ruled out","built up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>hand down</b> = give to the younger people in a family."},
      {"type":"mc","q":"I need new shoes. These are completely ___.","o":["worn out","handed down","ruled out","cut down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>wear out</b> = become old and useless because of use."},
      {"type":"mc","q":"Prices change so fast. It's hard to ___ them.","o":["keep up with","account for","take in","hand down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>keep up with</b> = go or learn at the same speed."},
      {"type":"mc","q":"Young people ___ half of all online shoppers.","o":["account for","keep up with","take in","bring in"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>account for</b> = be a part of a total; be the reason for."},
      {"type":"mc","q":"The doctor has ___ anything serious.","o":["ruled out","taken in","brought in","given out"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>rule out</b> = decide that something is not possible."},
      {"type":"mc","q":"We've ___ of milk again!","o":["run out","worn out","ruled out","died out"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>run out</b> = be used up; have no more left."},
      {"type":"mc","q":"Where did you ___? In Barcelona?","o":["grow up","break out","die out","run out"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>grow up</b> = become an adult."},
      {"type":"mc","q":"A fight ___ after the match.","o":["broke out","grew up","ran out","handed down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>break out</b> = start suddenly (a fire, a war)."}
    ]
  },
  colloc: {
    entries:[
      {"term":"play a crucial role","key":"role","m":"be a very important part of something","ex":"Sleep {plays a crucial role} in memory.","ex2":"Bees {play a crucial role} in farming.","alt":["game","act","function"]},
      {"term":"reduce emissions","key":"emissions","m":"produce less harmful gas","ex":"Cars must {reduce emissions}.","ex2":"The city wants to {reduce emissions} by 50%.","alt":["emits","smokes","missions"]},
      {"term":"maintain stability","key":"stability","m":"keep things calm and steady","ex":"The bank wants to {maintain stability}.","ex2":"Clear rules help {maintain stability} in a group.","alt":["stable","stabilise","stall"]},
      {"term":"make a living","key":"living","m":"earn the money you need to live","ex":"She {makes a living} as a photographer.","ex2":"It's hard to {make a living} from music.","alt":["live","lively","alive"]},
      {"term":"run a business","key":"business","m":"manage a company","ex":"My parents {run a small business}.","ex2":"It's not easy to {run a business}.","alt":["busy","busyness","work"]},
      {"term":"meet the needs of","key":"needs","m":"give people what they need","ex":"The school tries to {meet the needs} of every student.","ex2":"Shops must {meet the needs} of their customers.","alt":["needing","want","desire"]},
      {"term":"face a challenge","key":"challenge","m":"have to deal with something difficult","ex":"Small farms {face a big challenge} this year.","ex2":"Every new teacher {faces a challenge}.","alt":["challenging","change","chance"]},
      {"term":"take a risk","key":"risk","m":"do something that could go wrong","ex":"Sometimes you have to {take a risk}.","ex2":"He {took a big risk} when he left his job.","alt":["danger","threat","harm"]},
      {"term":"draw a conclusion","key":"conclusion","m":"decide something from the facts","ex":"Don't {draw a conclusion} too quickly.","ex2":"It's hard to {draw a conclusion} from so little data.","alt":["final","closing","ending"]},
      {"term":"set a goal","key":"goal","m":"decide what you want to achieve","ex":"{Set a goal} for every week.","ex2":"She {set a clear goal} for the year.","alt":["gold","ball","point"]},
      {"term":"gain experience","key":"experience","m":"learn by doing something","ex":"Volunteering helps you {gain experience}.","ex2":"I want to {gain more experience} before I apply.","alt":["experiment","expert","expect"]},
      {"term":"keep in mind","key":"mind","m":"remember","ex":"{Keep in mind} that the shop closes at six.","ex2":"Please {keep in mind} the deadline.","alt":["head","brain","memory"]},
      {"term":"break the law","key":"law","m":"do something illegal","ex":"Driving without a licence is {breaking the law}.","ex2":"He has never {broken the law}.","alt":["legal","low","lawyer"]},
      {"term":"do harm","key":"harm","m":"hurt or damage","ex":"Too much sun can {do harm} to your skin.","ex2":"A little chocolate won't {do you any harm}.","alt":["hurt","hard","harmful"]},
      {"term":"pay a visit","key":"visit","m":"go to see a person or a place","ex":"We {paid a visit} to my grandparents.","ex2":"You should {pay a visit} to the new museum.","alt":["visitor","view","vision"]},
      {"term":"catch someone's attention","key":"attention","m":"make someone notice","ex":"The bright poster {caught my attention}.","ex2":"Loud adverts try to {catch your attention}.","alt":["attend","intention","tension"]}
    ],
    items:[
      {"type":"mc","q":"Teachers ___ in children's lives.","o":["play a crucial role","reduce emissions","break the law","pay a visit"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>play a crucial role</b> = be a very important part of something."},
      {"type":"mc","q":"Electric buses help the city ___.","o":["reduce emissions","make a living","take a risk","keep in mind"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>reduce emissions</b> = produce less harmful gas."},
      {"type":"mc","q":"The central bank's job is to ___.","o":["maintain stability","break the law","do harm","pay a visit"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>maintain stability</b> = keep things calm and steady."},
      {"type":"mc","q":"It's hard to ___ as an artist.","o":["make a living","reduce emissions","maintain stability","break the law"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>make a living</b> = earn the money you need to live."},
      {"type":"mc","q":"My aunt ___ selling handmade jewellery.","o":["runs a business","pays a visit","takes a risk","draws a conclusion"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>run a business</b> = manage a company."},
      {"type":"mc","q":"The new hospital will ___ the whole town.","o":["meet the needs of","take a risk","draw a conclusion","set a goal"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>meet the needs of</b> = give people what they need."},
      {"type":"mc","q":"Small farms ___ when food prices fall.","o":["face a big challenge","pay a visit","keep in mind","set a goal"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>face a challenge</b> = have to deal with something difficult."},
      {"type":"mc","q":"Starting your own company means you have to ___.","o":["take a risk","break the law","do harm","reduce emissions"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take a risk</b> = do something that could go wrong."},
      {"type":"mc","q":"We can't ___ from just one experiment.","o":["draw a conclusion","make a living","pay a visit","run a business"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>draw a conclusion</b> = decide something from the facts."},
      {"type":"mc","q":"If you want to improve, ___ for each month.","o":["set a goal","do harm","break the law","catch my attention"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>set a goal</b> = decide what you want to achieve."},
      {"type":"mc","q":"An internship is a good way to ___.","o":["gain experience","do harm","break the law","reduce emissions"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>gain experience</b> = learn by doing something."},
      {"type":"mc","q":"___ that the museum is closed on Mondays.","o":["Keep in mind","Pay a visit","Take a risk","Set a goal"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>keep in mind</b> = remember."},
      {"type":"mc","q":"If you park there, you're ___.","o":["breaking the law","paying a visit","gaining experience","setting a goal"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>break the law</b> = do something illegal."},
      {"type":"mc","q":"One sweet won't ___.","o":["do you any harm","pay a visit","make a living","set a goal"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>do harm</b> = hurt or damage."},
      {"type":"mc","q":"Next time you're in Rome, ___ to the Vatican Museums.","o":["pay a visit","do harm","break the law","take a risk"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>pay a visit</b> = go to see a person or a place."},
      {"type":"mc","q":"The colourful shop window ___.","o":["caught my attention","made a living","broke the law","drew a conclusion"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>catch someone's attention</b> = make someone notice."}
    ]
  },
  fixed: {
    entries:[
      {"term":"at its core","key":"core","m":"basically; at its centre","ex":"{At its core}, the film is a love story.","ex2":"The problem, {at its core}, is money.","alt":["corn","coat","cord"]},
      {"term":"on the other hand","key":"other","m":"used to give a different side","ex":"The flat is small. {On the other hand}, it's cheap.","ex2":"I'd love to go. {On the other hand}, I'm really tired.","alt":["another","others","second"]},
      {"term":"such as","key":"such","m":"for example","ex":"I love fruits {such as} mangoes and kiwis.","ex2":"Sports {such as} tennis need good balance.","alt":["so","much","same"]},
      {"term":"not without","key":"without","m":"with some (problems or risks)","ex":"The trip was {not without} its problems.","ex2":"The plan is {not without} risks.","alt":["with","within","out"]},
      {"term":"fraught with","key":"with","m":"full of something bad","ex":"The journey was {fraught with} danger.","ex2":"The project is {fraught with} problems.","alt":["of","by","in"]},
      {"term":"in contrast","key":"contrast","m":"used to show a big difference","ex":"The north is wet. {In contrast}, the south is very dry.","ex2":"The city is noisy. {In contrast}, the village is calm.","alt":["compare","opposite","contrasting"]},
      {"term":"as well as","key":"well","m":"and also","ex":"She speaks French {as well as} German.","ex2":"{As well as} cooking, he loves painting.","alt":["good","best","much"]},
      {"term":"in general","key":"general","m":"usually; in most cases","ex":"{In general}, people sleep less in summer.","ex2":"I like dogs {in general}.","alt":["generally","generous","gender"]},
      {"term":"at the moment","key":"moment","m":"now","ex":"I'm busy {at the moment}.","ex2":"{At the moment}, she's living in Rome.","alt":["momentum","now","moments"]},
      {"term":"in particular","key":"particular","m":"especially","ex":"I love Italian food, pasta {in particular}.","ex2":"Is there anything {in particular} you want?","alt":["particularly","part","special"]},
      {"term":"in fact","key":"fact","m":"actually; really","ex":"I don't mind. {In fact}, I'm happy to help.","ex2":"He looks young. {In fact}, he's 50.","alt":["facts","factual","real"]},
      {"term":"as long as","key":"long","m":"only if","ex":"You can go out {as long as} you're back by ten.","ex2":"I'll help you {as long as} you help me too.","alt":["well","much","far"]},
      {"term":"for example","key":"example","m":"used before an example","ex":"Many animals, {for example} bears, sleep in winter.","ex2":"Some jobs, {for example} nursing, are very tiring.","alt":["exam","sample","examples"]},
      {"term":"in other words","key":"words","m":"said in a different way","ex":"He's not very tidy. {In other words}, his room is a mess.","ex2":"{In other words}, we need more time.","alt":["ways","terms","things"]},
      {"term":"to some extent","key":"extent","m":"partly","ex":"I agree with you {to some extent}.","ex2":"{To some extent}, the plan worked.","alt":["extend","extension","extra"]},
      {"term":"on the whole","key":"whole","m":"generally; in most ways","ex":"{On the whole}, the trip was great.","ex2":"The students, {on the whole}, did well.","alt":["hole","all","total"]}
    ],
    items:[
      {"type":"mc","q":"___, the book is about friendship.","o":["At its core","Such as","As long as","Not without"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at its core</b> = basically; at its centre."},
      {"type":"mc","q":"The job pays well. ___, the hours are long.","o":["On the other hand","Such as","As well as","In particular"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>on the other hand</b> = used to give a different side."},
      {"type":"mc","q":"I like outdoor sports, ___ hiking and climbing.","o":["such as","as long as","in contrast","at the moment"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>such as</b> = for example."},
      {"type":"mc","q":"The move was ___ its difficulties, but we're happy now.","o":["not without","such as","as well as","in general"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>not without</b> = with some (problems or risks)."},
      {"type":"mc","q":"The road through the mountains is ___ danger in winter.","o":["fraught with","such as","as long as","in particular"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>fraught with</b> = full of something bad."},
      {"type":"mc","q":"The north is rainy. ___, the south gets very little rain.","o":["In contrast","Such as","As long as","At its core"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in contrast</b> = used to show a big difference."},
      {"type":"mc","q":"She plays the guitar ___ the piano.","o":["as well as","such as","as long as","in contrast"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>as well as</b> = and also."},
      {"type":"mc","q":"___, I prefer tea to coffee.","o":["In general","Such as","Not without","Fraught with"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in general</b> = usually; in most cases."},
      {"type":"mc","q":"I can't talk ___. Can I call you later?","o":["at the moment","in particular","as well as","such as"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at the moment</b> = now."},
      {"type":"mc","q":"I love all kinds of music, but jazz ___.","o":["in particular","such as","as long as","fraught with"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in particular</b> = especially."},
      {"type":"mc","q":"It wasn't easy. ___, it was the hardest exam I've ever done.","o":["In fact","Such as","As long as","Not without"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in fact</b> = actually; really."},
      {"type":"mc","q":"You can borrow my bike ___ you look after it.","o":["as long as","as well as","such as","in fact"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>as long as</b> = only if."},
      {"type":"mc","q":"Some birds, ___ penguins, can't fly.","o":["for example","in fact","as long as","at its core"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>for example</b> = used before an example."},
      {"type":"mc","q":"He's always late and never helps. ___, he's not a good team player.","o":["In other words","Such as","As well as","As long as"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in other words</b> = said in a different way."},
      {"type":"mc","q":"I agree with you ___, but not completely.","o":["to some extent","such as","as well as","fraught with"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>to some extent</b> = partly."},
      {"type":"mc","q":"There were a few problems, but ___ the event was a success.","o":["on the whole","such as","as long as","not without"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>on the whole</b> = generally; in most ways."}
    ]
  },
  tests: [
    { title:"Why forests matter",
      body:"Forests [1] in keeping our planet healthy. Trees [2] carbon dioxide and release oxygen. They also give us useful products, [3] wood, fruit and medicine. Sadly, in many countries forests are being [4] to make space for farms, and some animals that live there could [5]. We all need to [6] that our choices as shoppers matter.",
      gaps:[
        {"k":"colloc","t":"play a crucial role","o":["play a crucial role","make a living","pay a visit","break the law"]},
        {"k":"phrasal","t":"take in","o":["take in","give out","wear out","rule out"]},
        {"k":"fixed","t":"such as","o":["such as","as long as","in contrast","at the moment"]},
        {"k":"phrasal","t":"cut down","o":["cut down","handed down","built up","ruled out"]},
        {"k":"phrasal","t":"die out","o":["die out","pay off","take in","build up"]},
        {"k":"colloc","t":"keep in mind","o":["keep in mind","pay a visit","take a risk","set a goal"]}
      ]},
    { title:"My first business",
      body:"Two years ago I decided to [1] and leave my office job. Now I [2] selling plants online. The first year was [3] its problems, but all the hard work has [4]. My shop is small. [5], I know every customer by name. My next step is to [6] for next year.",
      gaps:[
        {"k":"colloc","t":"take a risk","o":["take a risk","do harm","break the law","reduce emissions"]},
        {"k":"colloc","t":"run a business","o":["run a business","pay a visit","play a crucial role","draw a conclusion"]},
        {"k":"fixed","t":"not without","o":["not without","such as","as well as","in particular"]},
        {"k":"phrasal","t":"pay off","o":["paid off","worn out","broken out","handed down"]},
        {"k":"fixed","t":"on the other hand","o":["On the other hand","Such as","As long as","Fraught with"]},
        {"k":"colloc","t":"set a goal","o":["set a clear goal","do harm","pay a visit","break the law"]}
      ]},
    { title:"Grandma's recipes",
      body:"When I was a child, my grandmother's kitchen was the heart of our family. I [1] in a small house next to hers. Her recipes were [2] from her own mother. She cooked Italian food [3] Spanish dishes. She never measured anything; [4], every dish was a little different. When she was older, she couldn't [5] all the cooking, so now I do it. One day I'd like to [6] from her recipes by opening a restaurant.",
      gaps:[
        {"k":"phrasal","t":"grow up","o":["grew up","broke out","died out","ran out"]},
        {"k":"phrasal","t":"hand down","o":["handed down","worn out","cut down","ruled out"]},
        {"k":"fixed","t":"as well as","o":["as well as","such as","as long as","in contrast"]},
        {"k":"fixed","t":"in other words","o":["in other words","such as","as long as","fraught with"]},
        {"k":"phrasal","t":"keep up with","o":["keep up with","account for","take in","give out"]},
        {"k":"colloc","t":"make a living","o":["make a living","reduce emissions","maintain stability","break the law"]}
      ]}
  ]
};

const CLASS_2026_11_11 = {
  date: "2026-11-11",
  grammar: [
    { id:"embed", title:"Question words inside a sentence",
      explain:`
<section><h3>What is it?</h3>
<p>A question inside another sentence.</p>
<p>After the question word: normal order, subject + verb.</p>
<p class="exs">Where <b>is</b> the station? → Do you know where the station <b>is</b>?</p></section>
<section><h3>No do / does / did</h3>
<p class="exs">What <b>does</b> he want? → I don't know what he <b>wants</b>.</p>
<p class="exs no">I don't know what does he want. ✗</p></section>
<section><h3>Question words</h3>
<dl class="pairs">
<dt>how</dt><dd>the way<i>Scientists study <b>how</b> birds fly.</i></dd>
<dt>what</dt><dd>the thing<i>Tell me <b>what</b> you need.</i></dd>
<dt>which</dt><dd>one of a group<i>I can't decide <b>which</b> dress to buy.</i></dd>
<dt>why</dt><dd>the reason<i>Nobody knows <b>why</b> she left.</i></dd>
<dt>where / when</dt><dd>place / time<i>I forgot <b>when</b> the film starts.</i></dd>
<dt>whether / if</dt><dd>yes / no questions<i>I wonder <b>whether</b> it will rain.</i></dd>
</dl></section>
<section><h3>After prepositions</h3>
<p>A question word can come after a preposition.</p>
<p class="exs">It depends <b>on how</b> much it costs.</p>
<p class="exs">We talked <b>about what</b> to do.</p></section>
<section><h3>what, not that</h3>
<p><b>what</b> = the thing that.</p>
<p class="exs">That's exactly <b>what</b> I wanted. ✓</p>
<p class="exs no">That's exactly that I wanted. ✗</p></section>`,
      items:[
        {"type":"mc","q":"Do you know where the station ___?","o":["is","is it","does it","are"],"h":"After 'where': subject + verb.","e":"where the station <b>is</b>."},
        {"type":"mc","q":"Can you tell me what time the film ___?","o":["starts","does start","does it start","start"],"h":"No do / does in the middle of a sentence.","e":"what time the film <b>starts</b>."},
        {"type":"mc","q":"I don't understand ___ this machine works.","o":["how","what","which","that"],"h":"The way it works.","e":"<b>how</b> = the way."},
        {"type":"mc","q":"Nobody knows ___ she left so suddenly.","o":["why","what","which","whose"],"h":"The reason.","e":"<b>why</b> = the reason."},
        {"type":"mc","q":"I can't decide ___ of these two jackets to buy.","o":["which","what","how","why"],"h":"One of a group.","e":"<b>which</b> = one of a group."},
        {"type":"mc","q":"Tell me ___ you need and I'll get it.","o":["what","which","that","how"],"h":"The thing that you need.","e":"<b>what</b> = the thing that."},
        {"type":"mc","q":"I wonder ___ it will rain tomorrow.","o":["whether","what","which","that"],"h":"A yes/no question inside a sentence.","e":"<b>whether</b> (or if)."},
        {"type":"mc","q":"That's exactly ___ I wanted for my birthday!","o":["what","that","which","how"],"h":"The thing that I wanted.","e":"<b>what</b> I wanted."},
        {"type":"mc","q":"The price depends on ___ many people come.","o":["how","what","which","whether"],"h":"___ many …?","e":"depends on <b>how</b> many."},
        {"type":"mc","q":"We talked about ___ to do at the weekend.","o":["what","which","that","why"],"h":"The thing to do.","e":"about <b>what</b> to do."},
        {"type":"mc","q":"Which sentence is correct?","o":["I don't know where she lives.","I don't know where does she live.","I don't know where she does live.","I don't know where lives she."],"h":"Normal order after the question word.","e":"where <b>she lives</b>."},
        {"type":"mc","q":"Could you tell me ___ the bank opens?","o":["when","which","what","whose"],"h":"The time.","e":"<b>when</b> the bank opens."},
        {"type":"mc","q":"Scientists are studying ___ dolphins communicate.","o":["how","what","which","whose"],"h":"The way.","e":"<b>how</b> dolphins communicate."},
        {"type":"mc","q":"I asked him ___ he was coming to the party.","o":["whether","what","which","that"],"h":"A yes/no question inside a sentence.","e":"<b>whether</b> he was coming."},
        {"type":"mc","q":"Do you remember ___ we parked the car?","o":["where","which","what","whose"],"h":"The place.","e":"<b>where</b> we parked."},
        {"type":"mc","q":"It's hard to say ___ team will win.","o":["which","how","why","whether"],"h":"One of a group.","e":"<b>which</b> team."}
      ]},
    { id:"pperf", title:"Present perfect or past simple",
      explain:`
<section><h3>Present perfect</h3>
<p>have / has + past participle</p>
<dl class="pairs">
<dt>experience</dt><dd><i>I <b>have been</b> to Japan.</i></dd>
<dt>past → now</dt><dd><i>She <b>has lived</b> here for ten years.</i></dd>
<dt>result now</dt><dd><i>I<b>'ve lost</b> my keys. (I can't find them now.)</i></dd>
<dt>change</dt><dd><i>The city <b>has changed</b> a lot.</i></dd>
</dl></section>
<section><h3>Past simple</h3>
<p>A finished time in the past.</p>
<p class="exs">I <b>went</b> to Japan <b>in 2019</b>.</p>
<p class="exs">She <b>moved</b> here <b>ten years ago</b>.</p></section>
<section><h3>Time words</h3>
<dl class="pairs">
<dt>present perfect</dt><dd>for · since · ever · never · already · yet · just · so far</dd>
<dt>past simple</dt><dd>yesterday · ago · last week · in 2020 · when I was a child</dd>
</dl></section>
<section><h3>for or since?</h3>
<dl class="pairs">
<dt>for</dt><dd>a period<i>for three years</i></dd>
<dt>since</dt><dd>a starting point<i>since 2020 · since Monday</i></dd>
</dl></section>
<section><h3>Passive</h3>
<p class="exs">The bridge <b>has been closed</b> since Monday.</p></section>`,
      items:[
        {"type":"mc","q":"I ___ to London three times.","o":["have been","was going","am","had go"],"h":"An experience in your life.","e":"I <b>have been</b> to London."},
        {"type":"mc","q":"We ___ to Paris last summer.","o":["went","have gone","have been","go"],"h":"'last summer' = finished time.","e":"<b>went</b> + finished time."},
        {"type":"mc","q":"She ___ in Madrid since 2018.","o":["has lived","lived","lives","is living"],"h":"From the past until now.","e":"<b>has lived</b> … since."},
        {"type":"mc","q":"I've known him ___ ten years.","o":["for","since","during","ago"],"h":"A period of time.","e":"<b>for</b> + period."},
        {"type":"mc","q":"They've been married ___ 2015.","o":["since","for","from","ago"],"h":"A starting point.","e":"<b>since</b> + starting point."},
        {"type":"mc","q":"Have you ___ eaten sushi?","o":["ever","since","ago","last"],"h":"At any time in your life.","e":"Have you <b>ever</b>…?"},
        {"type":"mc","q":"I haven't finished my homework ___.","o":["yet","already","ever","still"],"h":"Negative, at the end of the sentence.","e":"haven't … <b>yet</b>."},
        {"type":"mc","q":"He ___ his leg when he was skiing.","o":["broke","has broken","breaks","has broke"],"h":"A finished moment in the past.","e":"<b>broke</b> (when he was skiing)."},
        {"type":"mc","q":"Look! Somebody ___ my bike.","o":["has stolen","have stolen","stealing","has stole"],"h":"A past action with a result now.","e":"<b>has stolen</b>."},
        {"type":"mc","q":"The town ___ a lot since I was a child.","o":["has changed","changed","changes","is changing"],"h":"Look at 'since'.","e":"<b>has changed</b> … since."},
        {"type":"mc","q":"When ___ you start learning English?","o":["did","have","has","do"],"h":"'When' asks about a finished time.","e":"When <b>did</b> you…?"},
        {"type":"mc","q":"I ___ just finished my essay.","o":["have","did","was","am"],"h":"just + present perfect.","e":"I <b>have</b> just finished."},
        {"type":"mc","q":"The museum ___ closed since last month.","o":["has been","was","is","had"],"h":"Passive, from the past until now.","e":"<b>has been</b> closed since…"},
        {"type":"mc","q":"So far, we ___ 200 tickets.","o":["have sold","sold","sell","are selling"],"h":"'So far' = until now.","e":"So far … <b>have sold</b>."},
        {"type":"mc","q":"She left the company two years ___.","o":["ago","since","for","already"],"h":"Past simple + time.","e":"two years <b>ago</b>."},
        {"type":"mc","q":"How long ___ you had this phone?","o":["have","did","do","are"],"h":"From the past until now.","e":"How long <b>have</b> you had…?"}
      ]},
    { id:"ability", title:"Ability: can, could, be able to",
      explain:`
<section><h3>can / could</h3>
<dl class="pairs">
<dt>can</dt><dd>ability now<i>She <b>can</b> speak four languages.</i></dd>
<dt>could</dt><dd>general ability in the past<i>I <b>could</b> swim when I was five.</i></dd>
</dl></section>
<section><h3>be able to</h3>
<p>Use it when <b>can</b> is not possible.</p>
<dl class="pairs">
<dt>future</dt><dd><i>I'll <b>be able to</b> help you tomorrow.</i></dd>
<dt>present perfect</dt><dd><i>I haven't <b>been able to</b> sleep.</i></dd>
<dt>after modals</dt><dd><i>You might <b>be able to</b> get a ticket.</i></dd>
<dt>after to</dt><dd><i>I'd like <b>to be able to</b> cook.</i></dd>
</dl></section>
<section><h3>One success in the past</h3>
<p>Use <b>was able to</b> or <b>managed to</b>, not <b>could</b>.</p>
<p class="exs">The fire spread fast, but everyone <b>managed to</b> escape. ✓</p>
<p class="exs no">…but everyone could escape. ✗</p>
<p>Negative: <b>couldn't</b> is fine.</p>
<p class="exs">I <b>couldn't</b> find my keys.</p></section>
<section><h3>Other ways</h3>
<dl class="pairs">
<dt>succeed in</dt><dd>+ -ing<i>She <b>succeeded in</b> passing.</i></dd>
<dt>be capable of</dt><dd>+ -ing<i>He's <b>capable of</b> winning.</i></dd>
</dl></section>`,
      items:[
        {"type":"mc","q":"I'm sorry, I ___ come to your party on Saturday.","o":["can't","couldn't","am not able","haven't been able"],"h":"Now you know you aren't free.","e":"I <b>can't</b> come."},
        {"type":"mc","q":"When I was six, I ___ ride a bike.","o":["could","can","am able","managed"],"h":"General ability in the past.","e":"<b>could</b> = general past ability."},
        {"type":"mc","q":"Don't worry. I'll ___ to help you tomorrow.","o":["be able","can","could","able"],"h":"Future: will + ?","e":"will <b>be able to</b>."},
        {"type":"mc","q":"I haven't ___ to sleep well this week.","o":["been able","could","can","be able"],"h":"Present perfect.","e":"haven't <b>been able to</b>."},
        {"type":"mc","q":"The fire spread quickly, but everyone ___ to escape.","o":["managed","could","can","succeeded"],"h":"One specific success in the past + to.","e":"<b>managed to</b> escape."},
        {"type":"mc","q":"She ___ in passing her driving test at the first attempt.","o":["succeeded","managed","could","was able"],"h":"Look at 'in' + -ing.","e":"<b>succeeded in</b> + -ing."},
        {"type":"mc","q":"You might ___ to get a cheap ticket online.","o":["be able","can","could","able"],"h":"After a modal.","e":"might <b>be able to</b>."},
        {"type":"mc","q":"I'd love to ___ able to play the piano.","o":["be","been","being","am"],"h":"to + infinitive.","e":"to <b>be</b> able to."},
        {"type":"mc","q":"Sorry, I ___ find your house. I got lost.","o":["couldn't","can't","wasn't able","haven't"],"h":"Negative, past.","e":"<b>couldn't</b> find."},
        {"type":"mc","q":"Is your brother ___ of running a marathon?","o":["capable","able","can","could"],"h":"Look at 'of' + -ing.","e":"<b>capable of</b> + -ing."},
        {"type":"mc","q":"If you practise every day, you ___ be able to speak fluently.","o":["will","can","are","have"],"h":"Future result.","e":"you <b>will</b> be able to."},
        {"type":"mc","q":"Will you be able ___ me at the airport?","o":["to meet","meet","meeting","met"],"h":"able + ?","e":"able <b>to</b> + verb."},
        {"type":"mc","q":"After hours of searching, we ___ to find the cat.","o":["were able","could","can","are able"],"h":"One success in the past + to.","e":"<b>were able to</b> find."},
        {"type":"mc","q":"My grandmother ___ read without glasses until she was 80.","o":["could","can","managed","succeeded"],"h":"General ability in the past.","e":"<b>could</b> read."},
        {"type":"mc","q":"Which sentence is correct?","o":["I've been able to finish the book.","I've could finish the book.","I've can finish the book.","I've be able to finish the book."],"h":"Present perfect of 'be able to'.","e":"have <b>been able to</b>."},
        {"type":"mc","q":"Not everyone is ___ to afford a car.","o":["able","capable","can","possible"],"h":"be ___ to + verb.","e":"be <b>able</b> to."}
      ]},
    { id:"purpose", title:"Linkers: purpose and result",
      explain:`
<section><h3>Purpose: why?</h3>
<dl class="pairs">
<dt>to + verb</dt><dd><i>I went out <b>to</b> buy bread.</i></dd>
<dt>in order to</dt><dd>more formal<i>We left early <b>in order to</b> avoid traffic.</i></dd>
<dt>so as not to</dt><dd><i>I whispered <b>so as not to</b> wake the baby.</i></dd>
<dt>so that</dt><dd>+ clause<i>I'll write it down <b>so that</b> I don't forget.</i></dd>
</dl>
<p><b>To</b> can also start a sentence.</p>
<p class="exs"><b>To</b> improve your English, read every day.</p></section>
<section><h3>Careful</h3>
<p class="exs no">I went out for buy bread. ✗</p>
<p class="exs">I went out <b>to</b> buy bread. ✓</p>
<p class="exs">I went out <b>for</b> some bread. ✓ (for + noun)</p></section>
<section><h3>Result</h3>
<dl class="pairs">
<dt>so</dt><dd><i>It was late, <b>so</b> we took a taxi.</i></dd>
<dt>As a result,</dt><dd>new sentence<i>The road was closed. <b>As a result,</b> we were late.</i></dd>
<dt>therefore</dt><dd>formal<i>He was ill and <b>therefore</b> missed the exam.</i></dd>
<dt>so … that</dt><dd><i>It was <b>so</b> cold <b>that</b> the lake froze.</i></dd>
<dt>such … that</dt><dd><i>It was <b>such</b> a long film <b>that</b> I fell asleep.</i></dd>
</dl></section>`,
      items:[
        {"type":"mc","q":"I went to the shop ___ buy some milk.","o":["to","for","so","that"],"h":"Purpose + verb.","e":"<b>to</b> + verb."},
        {"type":"mc","q":"We left early in order ___ miss the train.","o":["not to","to not","don't","no"],"h":"Negative of 'in order to'.","e":"in order <b>not to</b>."},
        {"type":"mc","q":"I'll write it down so ___ I don't forget.","o":["that","as","to","for"],"h":"so ___ + clause.","e":"so <b>that</b> + clause."},
        {"type":"mc","q":"She whispered so as ___ to wake the baby.","o":["not","no","don't","nothing"],"h":"Negative of 'so as to'.","e":"so as <b>not</b> to."},
        {"type":"mc","q":"___ improve your English, try to read every day.","o":["To","For","So","That"],"h":"Purpose at the start of the sentence.","e":"<b>To</b> improve…"},
        {"type":"mc","q":"The road was closed. As a ___, we were late.","o":["result","reason","cause","effect"],"h":"As a ___ = because of this.","e":"As a <b>result</b>."},
        {"type":"mc","q":"It was late, ___ we took a taxi home.","o":["so","because","although","for"],"h":"Result.","e":"…, <b>so</b> we took a taxi."},
        {"type":"mc","q":"He didn't study. ___, he failed the exam.","o":["As a result","Because","Although","In order to"],"h":"Result, new sentence + comma.","e":"<b>As a result,</b>"},
        {"type":"mc","q":"It was ___ cold that the lake froze.","o":["so","such","too","very"],"h":"Adjective + that.","e":"<b>so</b> + adjective + that."},
        {"type":"mc","q":"It was ___ a boring film that I fell asleep.","o":["such","so","too","very"],"h":"a + adjective + noun + that.","e":"<b>such</b> a + adjective + noun."},
        {"type":"mc","q":"I'm saving money ___ that I can travel next summer.","o":["so","such","in order","for"],"h":"___ that + clause.","e":"<b>so</b> that."},
        {"type":"mc","q":"They moved to the city ___ find work.","o":["to","for","so","that"],"h":"Purpose + verb.","e":"<b>to</b> + verb."},
        {"type":"mc","q":"He was injured and ___ couldn't play in the final.","o":["therefore","because","although","so that"],"h":"Formal result.","e":"and <b>therefore</b>."},
        {"type":"mc","q":"Which sentence is correct?","o":["I came here to study English.","I came here for study English.","I came here for to study English.","I came here so study English."],"h":"Purpose + verb.","e":"<b>to</b> study."},
        {"type":"mc","q":"We took a map ___ that we wouldn't get lost.","o":["so","such","to","for"],"h":"___ that + clause.","e":"<b>so</b> that."},
        {"type":"mc","q":"She called the shop ___ check the opening times.","o":["to","for","so","that"],"h":"Purpose + verb.","e":"<b>to</b> check."}
      ]},
    { id:"link2", title:"Linkers: contrast and condition",
      explain:`
<section><h3>Contrast + clause</h3>
<p>although · though · even though · while · whereas</p>
<p class="exs"><b>Although</b> it was late, we kept working.</p>
<p class="exs"><b>While</b> the job is well paid, it's very stressful.</p>
<p><b>while / whereas</b> can also compare two things:</p>
<p class="exs">I like the sea, <b>whereas</b> my sister prefers the mountains.</p></section>
<section><h3>Contrast + noun / -ing</h3>
<p>despite · in spite of</p>
<p class="exs"><b>Despite</b> the rain, we went out.</p>
<p class="exs"><b>In spite of</b> feeling tired, she finished the race.</p></section>
<section><h3>whether … or</h3>
<p>Two possibilities. It doesn't matter which one.</p>
<p class="exs"><b>Whether</b> you take the bus <b>or</b> the train, it takes an hour.</p></section>
<section><h3>Condition</h3>
<dl class="pairs">
<dt>if</dt><dd><i><b>If</b> it rains, we'll stay in.</i></dd>
<dt>unless</dt><dd>= if not<i><b>Unless</b> you hurry, you'll be late.</i></dd>
<dt>as long as / provided</dt><dd>= only if<i>You can go <b>as long as</b> you're back by 10.</i></dd>
<dt>without</dt><dd>+ noun / -ing<i><b>Without</b> your help, I couldn't do it.</i></dd>
<dt>otherwise</dt><dd>= if not<i>Hurry up, <b>otherwise</b> we'll miss the train.</i></dd>
</dl></section>
<section><h3>Adding information</h3>
<p>Moreover, · Furthermore, · In addition, · What's more,</p>
<p>New sentence + comma.</p></section>`,
      items:[
        {"type":"mc","q":"___ it was raining, we went for a walk.","o":["Although","Despite","However","Unless"],"h":"A clause follows (it was raining).","e":"<b>Although</b> + clause."},
        {"type":"mc","q":"___ the cold weather, the children played outside.","o":["Despite","Although","Even though","Unless"],"h":"A noun follows (the cold weather).","e":"<b>Despite</b> + noun."},
        {"type":"mc","q":"My brother loves football, ___ I prefer tennis.","o":["whereas","despite","unless","otherwise"],"h":"You're comparing two people.","e":"<b>whereas</b> compares two things."},
        {"type":"mc","q":"___ you like it or not, you have to do your homework.","o":["Whether","If","Unless","Although"],"h":"Look at 'or not'.","e":"<b>Whether</b> … or not."},
        {"type":"mc","q":"You won't pass ___ you study harder.","o":["unless","if","whether","despite"],"h":"= if you don't study harder.","e":"<b>unless</b> = if not."},
        {"type":"mc","q":"___ a map, we would have got lost.","o":["Without","Unless","Despite","Although"],"h":"A noun follows, and it's a condition.","e":"<b>Without</b> + noun."},
        {"type":"mc","q":"You can borrow my car as long ___ you drive carefully.","o":["as","so","that","like"],"h":"as long ___ = only if.","e":"as long <b>as</b>."},
        {"type":"mc","q":"Take an umbrella, ___ you'll get wet.","o":["otherwise","unless","whereas","despite"],"h":"= if you don't.","e":"<b>otherwise</b> = if not."},
        {"type":"mc","q":"___ the hotel was cheap, it was very comfortable.","o":["Even though","Despite","In spite of","However"],"h":"A clause follows.","e":"<b>Even though</b> + clause."},
        {"type":"mc","q":"The app is free. ___, it has no adverts.","o":["Moreover","Although","Whereas","Unless"],"h":"A new sentence that adds a positive point.","e":"<b>Moreover,</b> = and also."},
        {"type":"mc","q":"We'll play tennis tomorrow ___ it rains. If it rains, we'll go to the cinema.","o":["unless","if","whether","provided"],"h":"= if it doesn't rain.","e":"<b>unless</b> = if not."},
        {"type":"mc","q":"___ he's only 12, he plays the piano like a professional.","o":["Although","Despite","Whether","Unless"],"h":"A clause follows, contrast.","e":"<b>Although</b> + clause."},
        {"type":"mc","q":"___ you go by car or by train, the journey takes three hours.","o":["Whether","Either","If","Although"],"h":"Two possibilities, it doesn't matter which.","e":"<b>Whether</b> … or."},
        {"type":"mc","q":"In spite ___ the noise, I slept well.","o":["of","to","from","for"],"h":"In spite ___ + noun.","e":"In spite <b>of</b>."},
        {"type":"mc","q":"___ studying hard, she didn't get the grade she wanted.","o":["Despite","Although","Even though","Unless"],"h":"-ing follows.","e":"<b>Despite</b> + -ing."},
        {"type":"mc","q":"___ water, plants can't survive.","o":["Without","Unless","Despite","Otherwise"],"h":"A noun follows, and it's a condition.","e":"<b>Without</b> + noun."}
      ]},
    { id:"art", title:"Articles and possessives",
      explain:`
<section><h3>a / an</h3>
<p>One thing, mentioned for the first time, or a job.</p>
<p class="exs"><b>a</b> book · <b>an</b> apple · She's <b>a</b> nurse.</p>
<p><b>an</b> before a vowel SOUND:</p>
<p class="exs"><b>an</b> hour · <b>a</b> university</p></section>
<section><h3>the</h3>
<dl class="pairs">
<dt>already known</dt><dd><i>I bought a book. <b>The</b> book is great.</i></dd>
<dt>only one</dt><dd><i><b>the</b> sun · <b>the</b> internet</i></dd>
<dt>superlatives</dt><dd><i><b>the</b> best · <b>the</b> first</i></dd>
</dl></section>
<section><h3>No article</h3>
<p>General ideas: plural or uncountable nouns.</p>
<p class="exs">I love <b>music</b>. · <b>Dogs</b> are loyal.</p></section>
<section><h3>its or it's?</h3>
<dl class="pairs">
<dt>its</dt><dd>possessive<i>The company changed <b>its</b> name.</i></dd>
<dt>it's</dt><dd>= it is / it has<i><b>It's</b> raining.</i></dd>
</dl></section>
<section><h3>their / there / they're</h3>
<dl class="pairs">
<dt>their</dt><dd>possessive<i>They sold <b>their</b> car.</i></dd>
<dt>there</dt><dd>place · there is / are<i><b>There</b> are two cafés.</i></dd>
<dt>they're</dt><dd>= they are<i><b>They're</b> late.</i></dd>
</dl></section>`,
      items:[
        {"type":"mc","q":"The company has changed ___ logo.","o":["its","it's","his","it"],"h":"Possessive of 'it'.","e":"<b>its</b> = possessive."},
        {"type":"mc","q":"___ raining again. Take an umbrella.","o":["It's","Its","It","Is"],"h":"= It is.","e":"<b>It's</b> = it is."},
        {"type":"mc","q":"My parents sold ___ house last year.","o":["their","there","they're","its"],"h":"Possessive of 'they'.","e":"<b>their</b> = possessive."},
        {"type":"mc","q":"___ are three restaurants in my street.","o":["There","Their","They're","It"],"h":"There is / there are.","e":"<b>There</b> are."},
        {"type":"mc","q":"Where are the kids? ___ in the garden.","o":["They're","Their","There","Its"],"h":"= They are.","e":"<b>They're</b> = they are."},
        {"type":"mc","q":"She's ___ engineer.","o":["an","a","the","one"],"h":"A job, and a vowel sound.","e":"<b>an</b> engineer."},
        {"type":"mc","q":"I waited for ___ hour.","o":["an","a","any","some"],"h":"'hour' starts with a vowel SOUND.","e":"<b>an</b> hour."},
        {"type":"mc","q":"Which sentence is correct?","o":["I love music.","I love the musics.","I love a music.","I love musics."],"h":"General idea, uncountable.","e":"No article: I love <b>music</b>."},
        {"type":"mc","q":"It's ___ best pizza I've ever had.","o":["the","a","an","one"],"h":"Superlative.","e":"<b>the</b> best."},
        {"type":"mc","q":"We bought a car and a bike. ___ car is red.","o":["The","A","An","Its"],"h":"Already mentioned.","e":"<b>The</b> car (we know which one)."},
        {"type":"mc","q":"Every animal needs ___ own space.","o":["its","it's","his","our"],"h":"Possessive of 'it'.","e":"<b>its</b> own."},
        {"type":"mc","q":"Is ___ a bank near here?","o":["there","their","they're","it"],"h":"Is there…?","e":"Is <b>there</b>…?"},
        {"type":"mc","q":"My cousins are coming. ___ staying for a week.","o":["They're","Their","There","They"],"h":"= They are.","e":"<b>They're</b> staying."},
        {"type":"mc","q":"___ sun rises in the east.","o":["The","A","An","One"],"h":"There's only one.","e":"<b>The</b> sun."},
        {"type":"mc","q":"She's studying at ___ university in Madrid.","o":["a","an","any","some"],"h":"'university' starts with a 'y' sound.","e":"<b>a</b> university."},
        {"type":"mc","q":"The dog wagged ___ tail.","o":["its","it's","it","there"],"h":"Possessive of 'it'.","e":"<b>its</b> tail."}
      ]}
  ],
  phrasal: {
    entries:[
      {"term":"tap into","key":"into","m":"use something to get a benefit from it","ex":"Brands try to {tap into} our emotions.","ex2":"The app {taps into} people's love of games.","alt":["up","off","over"]},
      {"term":"end up","key":"up","m":"finally be in a place or situation","ex":"Most of the rubbish {ends up} in the sea.","ex2":"We {ended up} staying until midnight.","alt":["out","off","over"]},
      {"term":"break down","key":"down","m":"separate into small parts; decompose","ex":"Food waste {breaks down} quickly.","ex2":"Some materials take years to {break down}.","alt":["off","over","in"]},
      {"term":"switch to","key":"to","m":"change to something different","ex":"Many people have {switched to} electric cars.","ex2":"I {switched to} a cheaper phone plan.","alt":["into","on","for"]},
      {"term":"throw away","key":"away","m":"put in the rubbish","ex":"Don't {throw away} plastic bottles.","ex2":"We {throw away} too much food.","alt":["off","up","over"]},
      {"term":"get rid of","key":"rid","m":"remove something you don't want","ex":"I want to {get rid of} my old clothes.","ex2":"How can we {get rid of} the smell?","alt":["out","off","away"]},
      {"term":"cut back on","key":"back","m":"use or spend less","ex":"The office is {cutting back on} paper.","ex2":"We should {cut back on} plastic.","alt":["up","off","over"]},
      {"term":"pick up","key":"up","m":"learn without studying formally","ex":"She {picked up} Italian while living in Rome.","ex2":"Children {pick up} languages quickly.","alt":["on","out","off"]},
      {"term":"give off","key":"off","m":"produce a smell, heat, light or gas","ex":"Burning plastic {gives off} toxic gas.","ex2":"The lamp {gives off} a soft light.","alt":["up","away","over"]},
      {"term":"phase out","key":"out","m":"stop using something gradually","ex":"The government will {phase out} plastic bags.","ex2":"Old trains are being {phased out}.","alt":["off","down","away"]},
      {"term":"use up","key":"up","m":"use all of something","ex":"We've {used up} all the milk.","ex2":"Don't {use up} all the hot water!","alt":["out","off","over"]},
      {"term":"bring about","key":"about","m":"make something happen","ex":"The internet has {brought about} huge changes.","ex2":"The new law could {bring about} real change.","alt":["over","off","along"]},
      {"term":"sign up","key":"up","m":"register for something","ex":"I've {signed up} for a yoga class.","ex2":"Hundreds of people {signed up} to volunteer.","alt":["in","off","over"]},
      {"term":"go beyond","key":"beyond","m":"be more than","ex":"The film {goes beyond} simple entertainment.","ex2":"Her talent {goes beyond} music.","alt":["after","through","across"]},
      {"term":"look forward to","key":"forward","m":"be happy about something in the future","ex":"I'm {looking forward to} the holidays.","ex2":"We {look forward to} hearing from you.","alt":["ahead","front","before"]},
      {"term":"back up","key":"up","m":"make a copy of files","ex":"Always {back up} your photos.","ex2":"I {backed up} my laptop before the update.","alt":["on","off","down"]}
    ],
    items:[
      {"type":"mc","q":"Advertisers try to ___ our deepest fears.","o":["tap into","give off","phase out","back up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>tap into</b> = use something to get a benefit from it."},
      {"type":"mc","q":"A lot of plastic ___ in the oceans.","o":["ends up","signs up","picks up","backs up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>end up</b> = finally be in a place or situation."},
      {"type":"mc","q":"Bananas ___ quickly in compost.","o":["break down","sign up","look forward to","back up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>break down</b> = separate into small parts; decompose."},
      {"type":"mc","q":"We've ___ a renewable energy supplier.","o":["switched to","given off","thrown away","used up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>switch to</b> = change to something different."},
      {"type":"mc","q":"Please don't ___ the receipt. I might need it.","o":["throw away","tap into","sign up","bring about"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>throw away</b> = put in the rubbish."},
      {"type":"mc","q":"I need to ___ some old furniture before we move.","o":["get rid of","go beyond","tap into","switch to"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>get rid of</b> = remove something you don't want."},
      {"type":"mc","q":"The school is trying to ___ printing to save paper.","o":["cut back on","go beyond","give off","sign up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>cut back on</b> = use or spend less."},
      {"type":"mc","q":"He ___ a bit of Greek during his holiday.","o":["picked up","phased out","backed up","gave off"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>pick up</b> = learn without studying formally."},
      {"type":"mc","q":"This candle ___ a lovely smell.","o":["gives off","picks up","signs up","uses up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>give off</b> = produce a smell, heat, light or gas."},
      {"type":"mc","q":"Supermarkets are going to ___ single-use bags.","o":["phase out","pick up","look forward to","tap into"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>phase out</b> = stop using something gradually."},
      {"type":"mc","q":"Who ___ all the printer paper?","o":["used up","signed up","went beyond","tapped into"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>use up</b> = use all of something."},
      {"type":"mc","q":"Social media has ___ big changes in how we shop.","o":["brought about","backed up","signed up","picked up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>bring about</b> = make something happen."},
      {"type":"mc","q":"Have you ___ for the school trip yet?","o":["signed up","used up","given off","brought about"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>sign up</b> = register for something."},
      {"type":"mc","q":"Her kindness ___ what anyone expected.","o":["went beyond","ended up","signed up","gave off"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>go beyond</b> = be more than."},
      {"type":"mc","q":"I'm really ___ the summer holidays!","o":["looking forward to","giving off","backing up","ending up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>look forward to</b> = be happy about something in the future."},
      {"type":"mc","q":"Remember to ___ your files before updating your laptop.","o":["back up","give off","phase out","end up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>back up</b> = make a copy of files."}
    ]
  },
  colloc: {
    entries:[
      {"term":"take time","key":"take","m":"need a long time","ex":"It can {take years} to learn a language.","ex2":"Good things {take time}.","alt":["last","spend","pass"]},
      {"term":"pose a threat","key":"pose","m":"be a danger","ex":"Pollution can {pose a threat} to wildlife.","ex2":"These dogs don't {pose a serious threat}.","alt":["put","make","give"]},
      {"term":"raise concerns","key":"raise","m":"make people worried","ex":"Social media can {raise concerns} about privacy.","ex2":"The new rules will {raise concerns} among teachers.","alt":["rise","lift","grow"]},
      {"term":"introduce a ban","key":"ban","m":"start a law that stops something","ex":"Many countries have {introduced a ban} on plastic bags.","ex2":"The city wants to {introduce a ban} on cars in the centre.","alt":["stop","block","end"]},
      {"term":"draw attention to","key":"attention","m":"make people notice","ex":"The campaign {draws attention to} climate change.","ex2":"She tried not to {draw attention to} herself.","alt":["notice","look","eyes"]},
      {"term":"play a role","key":"role","m":"be an important part of something","ex":"Sleep {plays an important role} in learning.","ex2":"Technology will {play a big role} in the future.","alt":["game","act","function"]},
      {"term":"make a difference","key":"difference","m":"have a good effect","ex":"Small changes can {make a difference}.","ex2":"Volunteers {make a real difference}.","alt":["effect","different","differ"]},
      {"term":"run the risk","key":"risk","m":"be in a situation where something bad can happen","ex":"If you don't book, you {run the risk} of not getting a seat.","ex2":"Drivers who use their phones {run a huge risk}.","alt":["danger","threat","chance"]},
      {"term":"pay the price","key":"price","m":"suffer because of something you did","ex":"If you don't sleep, you'll {pay the price} tomorrow.","ex2":"The planet is {paying the price} for our habits.","alt":["money","fee","value"]},
      {"term":"cause damage","key":"damage","m":"harm something","ex":"The storm {caused serious damage}.","ex2":"Plastic can {cause damage} to marine life.","alt":["hurt","wound","broken"]},
      {"term":"gain insight","key":"insight","m":"understand something better","ex":"Diaries help historians {gain insight} into the past.","ex2":"Travelling helped me {gain insight} into other cultures.","alt":["view","vision","sight"]},
      {"term":"reach a conclusion","key":"conclusion","m":"decide after thinking","ex":"After a long meeting, we {reached a conclusion}.","ex2":"It's too early to {reach a conclusion}.","alt":["final","finish","closing"]},
      {"term":"keep track of","key":"track","m":"know what is happening","ex":"This app helps you {keep track of} your spending.","ex2":"It's hard to {keep track of} all my passwords.","alt":["trace","record","follow"]},
      {"term":"set an example","key":"example","m":"behave in a way that others should copy","ex":"Teachers should {set a good example}.","ex2":"She {sets an example} for her younger sisters.","alt":["model","sample","idea"]},
      {"term":"save money","key":"money","m":"spend less","ex":"Reusable bags help you {save money}.","ex2":"We cook at home to {save money}.","alt":["price","cost","pay"]},
      {"term":"make an impulsive decision","key":"impulsive","m":"decide quickly without thinking","ex":"Don't {make impulsive decisions} when you're angry.","ex2":"Tired shoppers often {make impulsive} choices.","alt":["impulse","impulsively","impulsion"]}
    ],
    items:[
      {"type":"mc","q":"It can ___ to see results when you start exercising.","o":["take time","pose a threat","set an example","run the risk"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take time</b> = need a long time."},
      {"type":"mc","q":"Rising sea levels ___ to coastal cities.","o":["pose a threat","take time","keep track","save money"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>pose a threat</b> = be a danger."},
      {"type":"mc","q":"The plan to close the library has ___ among local people.","o":["raised concerns","made a difference","kept track","set an example"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>raise concerns</b> = make people worried."},
      {"type":"mc","q":"The government plans to ___ on fireworks.","o":["introduce a ban","draw attention","pay the price","gain insight"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>introduce a ban</b> = start a law that stops something."},
      {"type":"mc","q":"Celebrities can help ___ important issues.","o":["draw attention to","take time","save money","set an example"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>draw attention to</b> = make people notice."},
      {"type":"mc","q":"Parents ___ in children's education.","o":["play an important role","reach a conclusion","cause damage","save money"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>play a role</b> = be an important part of something."},
      {"type":"mc","q":"Even small donations can ___.","o":["make a difference","pose a threat","reach a conclusion","take time"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>make a difference</b> = have a good effect."},
      {"type":"mc","q":"If you leave your bike unlocked, you ___ of it being stolen.","o":["run the risk","pay the price","set an example","gain insight"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>run the risk</b> = be in a situation where something bad can happen."},
      {"type":"mc","q":"He didn't train, and he ___ in the final.","o":["paid the price","set an example","kept track","drew attention"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>pay the price</b> = suffer because of something you did."},
      {"type":"mc","q":"The flood ___ to hundreds of homes.","o":["caused serious damage","made a difference","played a role","gained insight"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>cause damage</b> = harm something."},
      {"type":"mc","q":"Interviews help researchers ___ into people's habits.","o":["gain insight","save money","pay the price","introduce a ban"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>gain insight</b> = understand something better."},
      {"type":"mc","q":"After weeks of tests, the scientists ___.","o":["reached a conclusion","posed a threat","introduced a ban","kept track"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>reach a conclusion</b> = decide after thinking."},
      {"type":"mc","q":"I use a notebook to ___ my homework.","o":["keep track of","draw attention to","run the risk of","pose a threat to"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>keep track of</b> = know what is happening."},
      {"type":"mc","q":"Older students should ___ for the younger ones.","o":["set a good example","cause damage","pose a threat","take time"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>set an example</b> = behave in a way that others should copy."},
      {"type":"mc","q":"Buying second-hand clothes is a great way to ___.","o":["save money","pose a threat","reach a conclusion","introduce a ban"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>save money</b> = spend less."},
      {"type":"mc","q":"When you're tired, it's easy to ___ and buy things you don't need.","o":["make impulsive decisions","set an example","keep track","gain insight"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>make an impulsive decision</b> = decide quickly without thinking."}
    ]
  },
  fixed: {
    entries:[
      {"term":"mistake … for","key":"for","m":"think one thing is another","ex":"People often {mistake him for} his brother.","ex2":"Sorry, I {mistook you for} someone else.","alt":["as","by","with"]},
      {"term":"on a large scale","key":"on","m":"big, involving a lot of people or things","ex":"Recycling only works {on a large scale}.","ex2":"The company produces cars {on a large scale}.","alt":["in","by","with"]},
      {"term":"as a result","key":"As","m":"because of this","ex":"{As a result}, the match was cancelled.","ex2":"{As a result}, prices went up.","alt":["So","For","By"]},
      {"term":"between … and","key":"between","m":"connecting two things","ex":"There's a big difference {between} cats and dogs.","ex2":"You can choose {between} tea and coffee.","alt":["among","from","of"]},
      {"term":"based on","key":"on","m":"using something as the starting point","ex":"The film is {based on} a true story.","ex2":"Decisions should be {based on} facts.","alt":["in","of","at"]},
      {"term":"rather than","key":"rather","m":"instead of","ex":"Let's walk {rather than} take the bus.","ex2":"I prefer to read {rather than} watch TV.","alt":["better","instead","more"]},
      {"term":"in response to","key":"response","m":"as a reaction to","ex":"{In response to} complaints, the shop changed its rules.","ex2":"The bank wrote to me {in response to} my email.","alt":["respond","return","replying"]},
      {"term":"in terms of","key":"terms","m":"when you talk about this aspect","ex":"{In terms of} price, this phone is the best.","ex2":"The city is great {in terms of} transport.","alt":["term","words","ways"]},
      {"term":"at the expense of","key":"expense","m":"causing damage to something else","ex":"They built the hotel {at the expense of} the forest.","ex2":"Don't study {at the expense of} your sleep.","alt":["spend","expensive","paying"]},
      {"term":"on behalf of","key":"behalf","m":"representing someone","ex":"I'm writing {on behalf of} my company.","ex2":"She accepted the prize {on behalf of} the team.","alt":["half","side","place"]},
      {"term":"in the long run","key":"run","m":"after a long time","ex":"Exercise saves you money {in the long run}.","ex2":"{In the long run}, the plan will work.","alt":["time","way","road"]},
      {"term":"by far","key":"far","m":"by a large amount","ex":"She's {by far} the best player.","ex2":"This is {by far} the cheapest option.","alt":["much","long","most"]},
      {"term":"in danger of","key":"danger","m":"at risk of","ex":"The bridge is {in danger of} falling down.","ex2":"Many species are {in danger of} disappearing.","alt":["risk","threat","fear"]},
      {"term":"for the sake of","key":"sake","m":"to help someone or something","ex":"They stayed together {for the sake of} the children.","ex2":"Let's use less plastic {for the sake of} the planet.","alt":["help","aim","reason"]},
      {"term":"in the end","key":"end","m":"finally","ex":"{In the end}, we decided to stay at home.","ex2":"We argued for hours, but {in the end} we agreed.","alt":["finish","last","final"]},
      {"term":"at the same time","key":"same","m":"together; also","ex":"I can't study and listen to music {at the same time}.","ex2":"It's exciting and scary {at the same time}.","alt":["equal","similar","one"]}
    ],
    items:[
      {"type":"mc","q":"From far away, I mistook the rock ___ a seal.","o":["for","as","with","by"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>mistake … for</b> = think one thing is another."},
      {"type":"mc","q":"Solar panels are now produced ___.","o":["on a large scale","by far","rather than","on behalf of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>on a large scale</b> = big, involving a lot of people or things."},
      {"type":"mc","q":"It rained all week. ___, the festival was cancelled.","o":["As a result","Rather than","In terms of","By far"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>as a result</b> = because of this."},
      {"type":"mc","q":"What's the difference ___ a crocodile and an alligator?","o":["between","among","from","of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>between … and</b> = connecting two things."},
      {"type":"mc","q":"The series is ___ a famous novel.","o":["based on","rather than","by far","in terms of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>based on</b> = using something as the starting point."},
      {"type":"mc","q":"I'd prefer to cycle ___ drive.","o":["rather than","based on","in terms of","by far"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>rather than</b> = instead of."},
      {"type":"mc","q":"___ the protests, the company changed its plans.","o":["In response to","By far","Rather than","At the same time"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in response to</b> = as a reaction to."},
      {"type":"mc","q":"___ size, it's the biggest city in Europe.","o":["In terms of","Rather than","In the end","By far"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in terms of</b> = when you talk about this aspect."},
      {"type":"mc","q":"The new road was built ___ a beautiful park.","o":["at the expense of","in terms of","on behalf of","rather than"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at the expense of</b> = causing damage to something else."},
      {"type":"mc","q":"I'm calling ___ my mother, who can't come.","o":["on behalf of","at the expense of","in terms of","in danger of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>on behalf of</b> = representing someone."},
      {"type":"mc","q":"Buying good shoes is cheaper ___.","o":["in the long run","at the same time","on behalf of","in danger of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in the long run</b> = after a long time."},
      {"type":"mc","q":"This is ___ the best book I've read this year.","o":["by far","in the end","rather than","in terms of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>by far</b> = by a large amount."},
      {"type":"mc","q":"The old tower is ___ collapsing.","o":["in danger of","on behalf of","in terms of","rather than"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in danger of</b> = at risk of."},
      {"type":"mc","q":"Please slow down, ___ everyone's safety.","o":["for the sake of","in danger of","by far","in the end"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>for the sake of</b> = to help someone or something."},
      {"type":"mc","q":"We waited for an hour, but ___ the bus never came.","o":["in the end","by far","rather than","in terms of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in the end</b> = finally."},
      {"type":"mc","q":"You can't text and drive ___.","o":["at the same time","in the long run","by far","on behalf of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at the same time</b> = together; also."}
    ]
  },
  tests: [
    { title:"Less plastic at home",
      body:"Last month my family decided to [1] plastic. We stopped buying bottled water and [2] a water filter. We also [3] old plastic containers we didn't need. It wasn't easy and it [4], but now we [5] every month. Small changes really [6]!",
      gaps:[
        {"k":"phrasal","t":"cut back on","o":["cut back on","look forward to","go beyond","back up"]},
        {"k":"phrasal","t":"switch to","o":["switched to","gave off","used up","backed up"]},
        {"k":"phrasal","t":"get rid of","o":["got rid of","tapped into","signed up","gave off"]},
        {"k":"colloc","t":"take time","o":["took time","posed a threat","set an example","kept track"]},
        {"k":"colloc","t":"save money","o":["save money","raise concerns","pay the price","pose a threat"]},
        {"k":"colloc","t":"make a difference","o":["make a difference","run the risk","take time","cause damage"]}
      ]},
    { title:"Cars out of the centre",
      body:"Many cities have [1] on cars in the city centre. [2] complaints about pollution, our city did the same. [3], the air is much cleaner now. At first, some shop owners [4] about losing customers, but [5] most of them are happy. Cars still [6] to people walking in other parts of the city.",
      gaps:[
        {"k":"colloc","t":"introduce a ban","o":["introduced a ban","reached a conclusion","kept track","gained insight"]},
        {"k":"fixed","t":"in response to","o":["In response to","On behalf of","In terms of","By far"]},
        {"k":"fixed","t":"as a result","o":["As a result","Rather than","By far","In danger of"]},
        {"k":"colloc","t":"raise concerns","o":["raised concerns","made a difference","set an example","saved money"]},
        {"k":"fixed","t":"in the end","o":["in the end","by far","rather than","on a large scale"]},
        {"k":"colloc","t":"pose a threat","o":["pose a threat","take time","save money","set an example"]}
      ]},
    { title:"Learning Italian online",
      body:"In September I [1] for an online Italian course. I'm really [2] my trip to Rome next summer! The course is [3] real conversations, so I've [4] lots of useful expressions. I use an app to [5] new words. [6] price, it's much cheaper than a language school.",
      gaps:[
        {"k":"phrasal","t":"sign up","o":["signed up","backed up","gave off","used up"]},
        {"k":"phrasal","t":"look forward to","o":["looking forward to","giving off","backing up","tapping into"]},
        {"k":"fixed","t":"based on","o":["based on","rather than","by far","in danger of"]},
        {"k":"phrasal","t":"pick up","o":["picked up","phased out","given off","backed up"]},
        {"k":"colloc","t":"keep track of","o":["keep track of","pay the price","pose a threat","cause damage"]},
        {"k":"fixed","t":"in terms of","o":["In terms of","On behalf of","For the sake of","In the end"]}
      ]}
  ]
};

const CLASS_2026_11_04 = {
  date: "2026-11-04",
  grammar: [
    { id:"rel", title:"Relative clauses",
      explain:`
<section><h3>Defining</h3>
<p>Says WHICH person or thing.</p>
<p class="exs">The girl <b>who sits next to me</b> is Italian.</p>
<ul><li>No commas.</li><li>You can use <b>that</b>.</li><li>Object? You can drop the pronoun:<br><i>The film (that) we saw was great.</i></li></ul></section>
<section><h3>Non-defining</h3>
<p>Extra information.</p>
<p class="exs">My sister, <b>who lives in Paris</b>, is a nurse.</p>
<ul><li>Always between commas.</li><li>Never <b>that</b>.</li><li>Never drop the pronoun.</li></ul></section>
<section><h3>Which pronoun?</h3>
<dl class="pairs">
<dt>who</dt><dd>people<i>the man who called</i></dd>
<dt>which</dt><dd>things, animals<i>the bike which I bought</i></dd>
<dt>that</dt><dd>people or things · defining only<i>the book that you lent me</i></dd>
<dt>whose</dt><dd>possession<i>the girl whose phone was stolen</i></dd>
<dt>where</dt><dd>places<i>the town where I grew up</i></dd>
<dt>when</dt><dd>times<i>the day when we met</i></dd>
<dt>whom</dt><dd>people after a preposition<i>the people to whom I spoke</i></dd>
</dl></section>
<section><h3>which = the whole idea</h3>
<p>It can refer to everything before it.</p>
<p class="exs">He failed the exam, <b>which</b> surprised everyone.</p>
<p>Always after a comma.</p></section>
<section><h3>With prepositions</h3>
<p class="exs">the house (which) I live <b>in</b> → informal</p>
<p class="exs">the house <b>in which</b> I live → formal</p>
<p class="exs">30 students, <b>most of whom</b> were Italian</p></section>`,
      items:[
        {"type":"mc","q":"The woman ___ helped me was really kind.","o":["who","which","whose","where"],"h":"A person.","e":"<b>who</b> for people."},
        {"type":"mc","q":"This is the restaurant ___ we had our first date.","o":["where","which","who","whose"],"h":"A place + full clause.","e":"<b>where</b>."},
        {"type":"mc","q":"I have a friend ___ father is a famous chef.","o":["whose","who","who's","which"],"h":"The father belongs to the friend.","e":"<b>whose</b> father."},
        {"type":"mc","q":"My bike, ___ I bought second-hand, is very fast.","o":["which","that","what","who"],"h":"Commas + thing.","e":"Non-defining → <b>which</b>."},
        {"type":"mc","q":"He forgot to call his mum, ___ upset her a lot.","o":["which","that","what","it"],"h":"The relative refers to the whole first idea.","e":"Whole-clause <b>which</b>."},
        {"type":"mc","q":"The bus broke down, ___ meant we arrived two hours late.","o":["which","that","what","so"],"h":"Comma + refers to the whole event.","e":"<b>which</b> meant…"},
        {"type":"mc","q":"She has written four novels, two of ___ have won prizes.","o":["which","them","that","whom"],"h":"Preposition + ? for things.","e":"two of <b>which</b>."},
        {"type":"mc","q":"I'll never forget the day ___ I passed my driving test.","o":["when","which","where","whose"],"h":"Time.","e":"the day <b>when</b>."},
        {"type":"mc","q":"The people ___ we spoke to were very helpful.","o":["who","whose","which","what"],"h":"People, defining clause.","e":"<b>who</b> (also: that, whom)."},
        {"type":"mc","q":"The library has thousands of books, most of ___ are in English.","o":["which","whom","them","that"],"h":"most of + ? for things.","e":"most of <b>which</b>."},
        {"type":"mc","q":"The man ___ lives next door is a firefighter.","o":["who","which","whose","where"],"h":"A person, no commas.","e":"<b>who / that</b>."},
        {"type":"mc","q":"That's the shop ___ I bought my trainers.","o":["where","which","who","whose"],"h":"A place.","e":"<b>where</b>."},
        {"type":"mc","q":"I met a girl ___ brother plays for Barcelona.","o":["whose","who","who's","which"],"h":"Possession.","e":"<b>whose</b>."},
        {"type":"mc","q":"Our flight was cancelled, ___ was really annoying.","o":["which","that","what","who"],"h":"Refers to the whole previous idea.","e":"<b>which</b>."},
        {"type":"mc","q":"Paris, ___ is the capital of France, is visited by millions.","o":["which","that","what","where"],"h":"Commas + thing.","e":"<b>which</b> (never 'that' with commas)."},
        {"type":"mc","q":"The phone takes only an hour to charge, ___ is very convenient.","o":["which","that","what","it"],"h":"Comment on the whole idea.","e":"<b>which</b>."},
        {"type":"mc","q":"There were 30 students, most of ___ came from Italy.","o":["whom","who","them","which"],"h":"Preposition + people.","e":"most of <b>whom</b>."},
        {"type":"mc","q":"2020 was the year in ___ everything changed.","o":["which","that","when","what"],"h":"Preposition + ? (thing).","e":"in <b>which</b>."},
        {"type":"mc","q":"She missed the last bus, ___ meant she had to walk home.","o":["which","that","what","so"],"h":"A relative that refers to the whole first part of the sentence.","e":"<b>which</b> = the fact that she missed the bus."},
        {"type":"mc","q":"The concert was cancelled, ___ disappointed thousands of fans.","o":["which","that","what","it"],"h":"After a comma, referring to the whole event.","e":"<b>which</b>. <i>That</i> can't follow a comma."}
      ]},
    { id:"inv", title:"Inversion: Not only, Never, Hardly…",
      explain:`
<section><h3>What is it?</h3>
<p>Some negative words can go at the START of a sentence.</p>
<p>Then the word order changes, like in a question.</p>
<p class="exs">I have <b>never</b> seen this. → <b>Never have I</b> seen this.</p></section>
<section><h3>Auxiliary + subject</h3>
<dl class="pairs">
<dt>be</dt><dd><i>Not only <b>is it</b> cheap, it's also fast.</i></dd>
<dt>have</dt><dd><i>Never <b>have I</b> felt so tired.</i></dd>
<dt>modal</dt><dd><i>Under no circumstances <b>should you</b> open it.</i></dd>
<dt>no auxiliary?</dt><dd>use do / does / did<i>Not only <b>does she</b> sing, she also dances.</i></dd>
</dl></section>
<section><h3>Common starters</h3>
<dl class="pairs">
<dt>Not only … but also</dt><dd><i>Not only <b>did</b> she win, but she also broke the record.</i></dd>
<dt>Never / Rarely / Seldom</dt><dd><i>Rarely <b>do</b> we eat out.</i></dd>
<dt>Hardly … when</dt><dd><i>Hardly <b>had</b> I sat down when the phone rang.</i></dd>
<dt>No sooner … than</dt><dd><i>No sooner <b>had</b> we left than it started to rain.</i></dd>
<dt>Little</dt><dd><i>Little <b>did</b> he know the truth.</i></dd>
<dt>Only then / Only when</dt><dd><i>Only then <b>did</b> I understand.</i></dd>
<dt>Under no circumstances</dt><dd><i>…<b>should</b> you share your password.</i></dd>
</dl></section>
<section><h3>Careful</h3>
<p>If the word is NOT at the start, there's no inversion.</p>
<p class="exs">She <b>not only</b> sings, she also dances. ✓</p>
<p class="exs no">Not only she sings, she also dances. ✗</p></section>`,
      items:[
        {"type":"mc","q":"Not only ___ she speak French, but she also speaks Arabic.","o":["does","is","has","do"],"h":"'speak' has no auxiliary. Which one do we add?","e":"Not only <b>does</b> she speak… (do/does/did when there's no auxiliary)."},
        {"type":"mc","q":"Never ___ I seen such a beautiful beach.","o":["have","do","am","was"],"h":"'seen' is a past participle.","e":"Never <b>have</b> I seen… (present perfect)."},
        {"type":"mc","q":"Rarely ___ we go to the cinema these days.","o":["do","are","have","did"],"h":"Present simple, 'these days'.","e":"Rarely <b>do</b> we go…"},
        {"type":"mc","q":"Hardly had we arrived ___ it started to rain.","o":["when","than","then","that"],"h":"Hardly … ?","e":"Hardly … <b>when</b>."},
        {"type":"mc","q":"No sooner had the film started ___ the lights went out.","o":["than","when","then","that"],"h":"No sooner … ?","e":"No sooner … <b>than</b>."},
        {"type":"mc","q":"Little ___ he know that his life was about to change.","o":["did","does","had","was"],"h":"Past simple + 'know'.","e":"Little <b>did</b> he know…"},
        {"type":"mc","q":"Under no circumstances ___ leave the building during the exam.","o":["should you","you should","do","you"],"h":"Inversion: auxiliary first, then subject.","e":"Under no circumstances <b>should you</b> leave…"},
        {"type":"mc","q":"Only then ___ I realise how lucky I was.","o":["did","I did","had","was"],"h":"Past simple + 'realise'.","e":"Only then <b>did</b> I realise…"},
        {"type":"mc","q":"Not only ___ the hotel expensive, but it was also dirty.","o":["was","did","had","were"],"h":"The verb is 'be', past, singular.","e":"Not only <b>was</b> the hotel expensive…"},
        {"type":"mc","q":"Seldom ___ you find a restaurant this good.","o":["do","are","is","does"],"h":"Present simple + 'you'.","e":"Seldom <b>do</b> you find…"},
        {"type":"mc","q":"Not only did he forget my birthday, ___ he also forgot our anniversary.","o":["but","and","so","or"],"h":"Not only … ___ also.","e":"Not only … <b>but</b> also."},
        {"type":"mc","q":"Never before ___ so many people come to the festival.","o":["have","has","are","is"],"h":"Present perfect, plural subject.","e":"Never before <b>have</b> so many people come…"},
        {"type":"mc","q":"___ had I closed my eyes when the baby started crying.","o":["Hardly","No sooner","Only","Never"],"h":"Look at 'when' later in the sentence.","e":"<b>Hardly</b> … when. (No sooner goes with than.)"},
        {"type":"mc","q":"Which sentence is correct?","o":["Not only does music relax you, it also helps you focus.","Not only music relaxes you, it also helps you focus.","Not only music does relax you, it also helps you focus.","Not only relaxes music you, it also helps you focus."],"h":"After 'Not only' at the start: auxiliary + subject + verb.","e":"Not only <b>does music relax</b> you…"},
        {"type":"mc","q":"It ___ only saves money, but it also saves time.","o":["not","does","is","so"],"h":"'Not only' in the middle of the sentence.","e":"It <b>not only</b> saves money… (no inversion here)."},
        {"type":"mc","q":"Only when you have finished ___ go out.","o":["can you","you can","are you","you are"],"h":"Only when … → inversion in the main part.","e":"Only when you have finished <b>can you</b> go out."}
      ]},
    { id:"comp", title:"Comparatives and superlatives",
      explain:`
<section><h3>Short adjectives</h3>
<dl class="pairs">
<dt>-er / -est</dt><dd><i>cheap → cheap<b>er</b> → the cheap<b>est</b></i></dd>
<dt>-y → -ier / -iest</dt><dd><i>easy → eas<b>ier</b> → the eas<b>iest</b></i></dd>
</dl></section>
<section><h3>Long adjectives</h3>
<dl class="pairs">
<dt>more / most</dt><dd><i><b>more</b> relaxed · the <b>most</b> interesting</i></dd>
<dt>less / least</dt><dd><i><b>less</b> expensive · the <b>least</b> popular</i></dd>
</dl>
<p>With a noun: a + more + adjective + noun.</p>
<p class="exs">a <b>more</b> relaxed lifestyle</p></section>
<section><h3>Irregular</h3>
<dl class="pairs">
<dt>good</dt><dd>better · the best</dd>
<dt>bad</dt><dd>worse · the worst</dd>
<dt>far</dt><dd>further · the furthest</dd>
</dl></section>
<section><h3>Comparing</h3>
<dl class="pairs">
<dt>than</dt><dd><i>older <b>than</b> me</i></dd>
<dt>as … as</dt><dd><i>not <b>as</b> tall <b>as</b> you</i></dd>
<dt>much / far / even</dt><dd>+ comparative<i><b>much</b> easier · <b>even</b> worse</i></dd>
<dt>the …, the …</dt><dd><i><b>The more</b> you read, <b>the better</b> you write.</i></dd>
</dl></section>
<section><h3>the first / last / only + to</h3>
<p class="exs">She was <b>the first to</b> arrive.</p>
<p class="exs">He was <b>the only</b> one <b>to</b> pass.</p></section>`,
      items:[
        {"type":"mc","q":"This exercise is ___ than the last one.","o":["easier","more easy","easiest","the easiest"],"h":"Short adjective ending in -y + than.","e":"easy → <b>easier</b> than."},
        {"type":"mc","q":"It's the ___ film I've ever seen.","o":["worst","worse","baddest","most bad"],"h":"Superlative of 'bad'.","e":"bad → worse → <b>the worst</b>."},
        {"type":"mc","q":"Living in a village is ___ stressful than living in a city.","o":["less","least","fewer","little"],"h":"Comparative with 'than', the opposite of 'more'.","e":"<b>less</b> + adjective + than."},
        {"type":"mc","q":"She's ___ hard-working student in the class.","o":["the most","more","the more","most"],"h":"Superlative of a long adjective.","e":"<b>the most</b> hard-working."},
        {"type":"mc","q":"My new laptop is ___ faster than my old one.","o":["much","very","more","most"],"h":"Which word goes before a comparative?","e":"<b>much</b> faster. Not <i>very</i>."},
        {"type":"mc","q":"He isn't as tall ___ his brother.","o":["as","than","like","so"],"h":"as … ?","e":"as tall <b>as</b>."},
        {"type":"mc","q":"The ___ you practise, the better you get.","o":["more","most","much","many"],"h":"the …, the … ","e":"<b>The more</b> …, the better …"},
        {"type":"mc","q":"Moving to the countryside gave them a ___ relaxed lifestyle.","o":["more","much","many","as"],"h":"a + comparative + adjective + noun.","e":"a <b>more</b> relaxed lifestyle."},
        {"type":"mc","q":"Mount Everest is the ___ mountain in the world.","o":["highest","higher","most high","more high"],"h":"Superlative of a short adjective.","e":"<b>the highest</b>."},
        {"type":"mc","q":"Ana was the first ___ finish the race.","o":["to","that","for","of"],"h":"the first + ? + verb.","e":"the first <b>to</b> finish."},
        {"type":"mc","q":"Could you speak a bit ___, please? I can't hear you.","o":["louder","loud","loudest","most loud"],"h":"Comparative: more loud?","e":"<b>louder</b>."},
        {"type":"mc","q":"The weather today is ___ worse than yesterday.","o":["even","very","more","most"],"h":"Which word makes a comparative stronger?","e":"<b>even</b> worse."},
        {"type":"mc","q":"This is ___ expensive hotel in town.","o":["the most","the more","most","more"],"h":"Superlative of a long adjective.","e":"<b>the most</b> expensive."},
        {"type":"mc","q":"Our house is ___ from the station than yours.","o":["further","furthest","far","farest"],"h":"Comparative of 'far'.","e":"far → <b>further</b>."},
        {"type":"mc","q":"The older he gets, ___ he becomes.","o":["the wiser","wiser","the wisest","more wise"],"h":"the …, the …","e":"The older …, <b>the wiser</b> …"},
        {"type":"mc","q":"She was the only person ___ remember my name.","o":["to","for","of","at"],"h":"the only + ? + verb.","e":"the only person <b>to</b> remember."}
      ]},
    { id:"ing", title:"-ing forms",
      explain:`
<section><h3>-ing as a noun</h3>
<p>The -ing form can be the subject of a sentence.</p>
<p class="exs"><b>Reading</b> before bed helps you relax.</p>
<p class="exs"><b>Swimming</b> is good for your back.</p></section>
<section><h3>After prepositions</h3>
<p>After a preposition → always -ing.</p>
<p class="exs">by <b>reading</b> · before <b>leaving</b> · without <b>saying</b> goodbye</p>
<p class="exs">interested in <b>learning</b> · good at <b>drawing</b></p></section>
<section><h3>After some verbs</h3>
<dl class="pairs">
<dt>+ -ing</dt><dd>enjoy, avoid, finish, mind, suggest, keep, consider, risk</dd>
<dt>+ to</dt><dd>want, decide, hope, plan, agree, refuse, promise, manage</dd>
</dl>
<p class="exs">I enjoy <b>cooking</b>. · I decided <b>to cook</b> dinner.</p></section>
<section><h3>-ing for a result</h3>
<p>After a comma, -ing can show the result of the first part.</p>
<p class="exs">The bus broke down, <b>leaving</b> us in the middle of nowhere.</p></section>
<section><h3>make it + adjective + to</h3>
<p class="exs">The noise <b>makes it</b> hard <b>to</b> sleep.</p></section>`,
      items:[
        {"type":"mc","q":"___ in the sea is my favourite thing about summer.","o":["Swimming","Swim","To swimming","Swam"],"h":"The subject of the sentence is an activity.","e":"<b>Swimming</b> is… (-ing as a noun)."},
        {"type":"mc","q":"You can improve your English by ___ films in English.","o":["watching","watch","to watch","watched"],"h":"After a preposition (by).","e":"by <b>watching</b>."},
        {"type":"mc","q":"She left without ___ goodbye.","o":["saying","say","to say","said"],"h":"After a preposition (without).","e":"without <b>saying</b>."},
        {"type":"mc","q":"I'm really interested in ___ Japanese.","o":["learning","learn","to learn","learnt"],"h":"interested in + ?","e":"interested in <b>learning</b>."},
        {"type":"mc","q":"We enjoy ___ to new places.","o":["travelling","to travel","travel","travelled"],"h":"enjoy + ?","e":"enjoy + <b>-ing</b>."},
        {"type":"mc","q":"He decided ___ his job and travel the world.","o":["to leave","leaving","leave","left"],"h":"decide + ?","e":"decide + <b>to</b>."},
        {"type":"mc","q":"The factory closed, ___ hundreds of people without work.","o":["leaving","left","leaves","to leave"],"h":"After a comma, a result of the first part.","e":"…, <b>leaving</b> hundreds of people… (result)."},
        {"type":"mc","q":"Do you mind ___ the window?","o":["opening","to open","open","opened"],"h":"mind + ?","e":"mind + <b>-ing</b>."},
        {"type":"mc","q":"The loud music made ___ impossible to concentrate.","o":["it","that","this","there"],"h":"make ___ + adjective + to.","e":"made <b>it</b> impossible to…"},
        {"type":"mc","q":"Would you consider ___ abroad?","o":["working","to work","work","worked"],"h":"consider + ?","e":"consider + <b>-ing</b>."},
        {"type":"mc","q":"Before ___ the house, check that the windows are closed.","o":["leaving","leave","to leave","left"],"h":"After a preposition (before).","e":"before <b>leaving</b>."},
        {"type":"mc","q":"She managed ___ the exam even though she was ill.","o":["to pass","passing","pass","passed"],"h":"manage + ?","e":"manage + <b>to</b>."},
        {"type":"mc","q":"___ too much sugar is bad for your teeth.","o":["Eating","Eat","Eaten","To eating"],"h":"The subject of the sentence is an activity.","e":"<b>Eating</b> too much sugar is…"},
        {"type":"mc","q":"He's very good at ___ people laugh.","o":["making","make","to make","made"],"h":"good at + ?","e":"good at <b>making</b>."},
        {"type":"mc","q":"It snowed all night, ___ the roads dangerous.","o":["making","made","makes","to make"],"h":"After a comma, a result of the first part.","e":"…, <b>making</b> the roads dangerous."},
        {"type":"mc","q":"They suggested ___ a taxi to the airport.","o":["taking","to take","take","took"],"h":"suggest + ?","e":"suggest + <b>-ing</b>."}
      ]},
    { id:"link2", title:"Linkers: contrast and condition",
      explain:`
<section><h3>Contrast + clause</h3>
<p>although · though · even though · while · whereas</p>
<p class="exs"><b>Although</b> it was late, we kept working.</p>
<p class="exs"><b>While</b> the job is well paid, it's very stressful.</p>
<p><b>while / whereas</b> can also compare two things:</p>
<p class="exs">I like the sea, <b>whereas</b> my sister prefers the mountains.</p></section>
<section><h3>Contrast + noun / -ing</h3>
<p>despite · in spite of</p>
<p class="exs"><b>Despite</b> the rain, we went out.</p>
<p class="exs"><b>In spite of</b> feeling tired, she finished the race.</p></section>
<section><h3>whether … or</h3>
<p>Two possibilities. It doesn't matter which one.</p>
<p class="exs"><b>Whether</b> you take the bus <b>or</b> the train, it takes an hour.</p></section>
<section><h3>Condition</h3>
<dl class="pairs">
<dt>if</dt><dd><i><b>If</b> it rains, we'll stay in.</i></dd>
<dt>unless</dt><dd>= if not<i><b>Unless</b> you hurry, you'll be late.</i></dd>
<dt>as long as / provided</dt><dd>= only if<i>You can go <b>as long as</b> you're back by 10.</i></dd>
<dt>without</dt><dd>+ noun / -ing<i><b>Without</b> your help, I couldn't do it.</i></dd>
<dt>otherwise</dt><dd>= if not<i>Hurry up, <b>otherwise</b> we'll miss the train.</i></dd>
</dl></section>
<section><h3>Adding information</h3>
<p>Moreover, · Furthermore, · In addition, · What's more,</p>
<p>New sentence + comma.</p></section>`,
      items:[
        {"type":"mc","q":"___ it was raining, we went for a walk.","o":["Although","Despite","However","Unless"],"h":"A clause follows (it was raining).","e":"<b>Although</b> + clause."},
        {"type":"mc","q":"___ the cold weather, the children played outside.","o":["Despite","Although","Even though","Unless"],"h":"A noun follows (the cold weather).","e":"<b>Despite</b> + noun."},
        {"type":"mc","q":"My brother loves football, ___ I prefer tennis.","o":["whereas","despite","unless","otherwise"],"h":"You're comparing two people.","e":"<b>whereas</b> compares two things."},
        {"type":"mc","q":"___ you like it or not, you have to do your homework.","o":["Whether","If","Unless","Although"],"h":"Look at 'or not'.","e":"<b>Whether</b> … or not."},
        {"type":"mc","q":"You won't pass ___ you study harder.","o":["unless","if","whether","despite"],"h":"= if you don't study harder.","e":"<b>unless</b> = if not."},
        {"type":"mc","q":"___ a map, we would have got lost.","o":["Without","Unless","Despite","Although"],"h":"A noun follows, and it's a condition.","e":"<b>Without</b> + noun."},
        {"type":"mc","q":"You can borrow my car as long ___ you drive carefully.","o":["as","so","that","like"],"h":"as long ___ = only if.","e":"as long <b>as</b>."},
        {"type":"mc","q":"Take an umbrella, ___ you'll get wet.","o":["otherwise","unless","whereas","despite"],"h":"= if you don't.","e":"<b>otherwise</b> = if not."},
        {"type":"mc","q":"___ the hotel was cheap, it was very comfortable.","o":["Even though","Despite","In spite of","However"],"h":"A clause follows.","e":"<b>Even though</b> + clause."},
        {"type":"mc","q":"The app is free. ___, it has no adverts.","o":["Moreover","Although","Whereas","Unless"],"h":"A new sentence that adds a positive point.","e":"<b>Moreover,</b> = and also."},
        {"type":"mc","q":"We'll play tennis tomorrow ___ it rains. If it rains, we'll go to the cinema.","o":["unless","if","whether","provided"],"h":"= if it doesn't rain.","e":"<b>unless</b> = if not."},
        {"type":"mc","q":"___ he's only 12, he plays the piano like a professional.","o":["Although","Despite","Whether","Unless"],"h":"A clause follows, contrast.","e":"<b>Although</b> + clause."},
        {"type":"mc","q":"___ you go by car or by train, the journey takes three hours.","o":["Whether","Either","If","Although"],"h":"Two possibilities, it doesn't matter which.","e":"<b>Whether</b> … or."},
        {"type":"mc","q":"In spite ___ the noise, I slept well.","o":["of","to","from","for"],"h":"In spite ___ + noun.","e":"In spite <b>of</b>."},
        {"type":"mc","q":"___ studying hard, she didn't get the grade she wanted.","o":["Despite","Although","Even though","Unless"],"h":"-ing follows.","e":"<b>Despite</b> + -ing."},
        {"type":"mc","q":"___ water, plants can't survive.","o":["Without","Unless","Despite","Otherwise"],"h":"A noun follows, and it's a condition.","e":"<b>Without</b> + noun."}
      ]},
    { id:"modal", title:"Modals: obligation and advice",
      explain:`
<section><h3>Obligation</h3>
<dl class="pairs">
<dt>must</dt><dd>the speaker thinks it's necessary<i>I <b>must</b> call my mum.</i></dd>
<dt>have to</dt><dd>a rule or a situation<i>We <b>have to</b> wear a uniform.</i></dd>
<dt>need to</dt><dd>it's necessary<i>You <b>need to</b> book in advance.</i></dd>
</dl></section>
<section><h3>Advice</h3>
<dl class="pairs">
<dt>should / ought to</dt><dd><i>You <b>should</b> see a doctor.</i></dd>
<dt>had better</dt><dd>strong advice<i>You'<b>d better</b> hurry.</i></dd>
</dl></section>
<section><h3>Negative: careful!</h3>
<dl class="pairs">
<dt>mustn't</dt><dd>it's not allowed<i>You <b>mustn't</b> smoke here.</i></dd>
<dt>don't have to</dt><dd>it isn't necessary<i>You <b>don't have to</b> come.</i></dd>
<dt>needn't</dt><dd>it isn't necessary<i>You <b>needn't</b> worry.</i></dd>
</dl></section>
<section><h3>Past</h3>
<dl class="pairs">
<dt>had to</dt><dd><i>I <b>had to</b> work late yesterday.</i></dd>
<dt>didn't have to</dt><dd><i>We <b>didn't have to</b> pay.</i></dd>
<dt>should have</dt><dd>+ past participle: criticism<i>You <b>should have</b> told me.</i></dd>
</dl>
<p><b>must</b> has no past form. Use <b>had to</b>.</p></section>`,
      items:[
        {"type":"mc","q":"You ___ smoke in the hospital. It's forbidden.","o":["mustn't","don't have to","needn't","don't need to"],"h":"It's not allowed.","e":"<b>mustn't</b> = it's not allowed."},
        {"type":"mc","q":"You ___ bring food. Lunch is included.","o":["don't have to","mustn't","haven't to","aren't to"],"h":"It isn't necessary.","e":"<b>don't have to</b> = not necessary."},
        {"type":"mc","q":"Yesterday I ___ get up at 5 a.m. to catch my flight.","o":["had to","must","have to","musted"],"h":"Past obligation.","e":"<b>had to</b> (must has no past)."},
        {"type":"mc","q":"You look tired. You ___ go to bed earlier.","o":["should","must to","ought","have"],"h":"Advice.","e":"<b>should</b> + verb."},
        {"type":"mc","q":"In my school, we ___ wear a uniform. It's the rule.","o":["have to","has to","must to","need"],"h":"A rule, with 'we'.","e":"we <b>have to</b>."},
        {"type":"mc","q":"You ___ worry. Everything is under control.","o":["needn't","don't need","haven't to","mustn't to"],"h":"It isn't necessary.","e":"<b>needn't</b> + verb."},
        {"type":"mc","q":"You ___ told me it was your birthday! I would have bought you a present.","o":["should have","should","must","had to"],"h":"Criticism about the past.","e":"<b>should have</b> + past participle."},
        {"type":"mc","q":"We'd ___ leave now or we'll miss the bus.","o":["better","best","should","must"],"h":"Strong advice: We'd ___ …","e":"We'd <b>better</b> leave."},
        {"type":"mc","q":"Do I ___ to book a table, or can we just go?","o":["need","must","should","ought"],"h":"Which one is followed by 'to'?","e":"<b>need to</b>."},
        {"type":"mc","q":"Students ___ to switch off their phones during exams.","o":["have","must","should","need to"],"h":"Which one is followed by 'to'?","e":"<b>have to</b>."},
        {"type":"mc","q":"She ___ to work at the weekend last month because they were very busy.","o":["had","must","has","have"],"h":"Past, + to.","e":"<b>had to</b>."},
        {"type":"mc","q":"You ought ___ apologise to her.","o":["to","for","that","at"],"h":"ought + ?","e":"ought <b>to</b>."},
        {"type":"mc","q":"Drivers ___ stop at a red light. It's the law.","o":["have to","don't have to","needn't","ought"],"h":"A rule.","e":"<b>have to</b>."},
        {"type":"mc","q":"We ___ pay to visit the museum. It was free!","o":["didn't have to","mustn't","hadn't to","needn't to"],"h":"Past, not necessary.","e":"<b>didn't have to</b>."},
        {"type":"mc","q":"Which sentence means 'It's not necessary'?","o":["You don't have to come.","You mustn't come.","You shouldn't come.","You can't come."],"h":"Careful with mustn't!","e":"<b>don't have to</b> = not necessary. <i>mustn't</i> = not allowed."},
        {"type":"mc","q":"You'd ___ see a doctor about that cough.","o":["better","rather","best","should"],"h":"Strong advice: You'd ___ …","e":"You'd <b>better</b> see a doctor."}
      ]}
  ],
  phrasal: {
    entries:[
      {"term":"dive into","key":"into","m":"start doing something with a lot of energy","ex":"She {dived into} her new project.","ex2":"As soon as he got home, he {dived into} the new novel.","alt":["up","off","over"]},
      {"term":"turn to","key":"to","m":"go to someone or something for help","ex":"When she feels sad, she {turns to} music.","ex2":"Many people {turn to} their friends for advice.","alt":["into","up","over"]},
      {"term":"drive up","key":"up","m":"make prices go higher","ex":"The new airport has {driven up} house prices.","ex2":"Tourism is {driving up} the cost of living.","alt":["out","off","over"]},
      {"term":"price out","key":"out","m":"make something too expensive for someone","ex":"High rents are {pricing young people out} of the city.","ex2":"Many families have been {priced out} of the area.","alt":["off","up","away"]},
      {"term":"take up","key":"up","m":"start a new hobby","ex":"I've {taken up} yoga.","ex2":"He {took up} the guitar at 40.","alt":["on","in","over"]},
      {"term":"look up","key":"up","m":"find information in a book or online","ex":"If you don't know a word, {look it up}.","ex2":"I {looked up} the bus times online.","alt":["after","off","down"]},
      {"term":"come up with","key":"up","m":"think of an idea","ex":"She {came up with} a brilliant plan.","ex2":"We need to {come up with} a name for the band.","alt":["over","across","in"]},
      {"term":"put up with","key":"up","m":"accept something annoying","ex":"I can't {put up with} this noise any more.","ex2":"How do you {put up with} your noisy neighbours?","alt":["off","on","out"]},
      {"term":"break down","key":"down","m":"stop working (a machine or car)","ex":"Our car {broke down} on the motorway.","ex2":"The washing machine has {broken down} again.","alt":["up","off","out"]},
      {"term":"set up","key":"up","m":"start a business or organisation","ex":"She {set up} her own company at 25.","ex2":"They want to {set up} a reading club.","alt":["off","out","on"]},
      {"term":"carry out","key":"out","m":"do a task, a study or an experiment","ex":"Scientists {carried out} a study on sleep.","ex2":"The police will {carry out} an investigation.","alt":["on","off","over"]},
      {"term":"cut down on","key":"down","m":"do or use less of something","ex":"I'm trying to {cut down on} sugar.","ex2":"You should {cut down on} screen time.","alt":["up","off","over"]},
      {"term":"find out","key":"out","m":"discover information","ex":"I {found out} the truth yesterday.","ex2":"Can you {find out} what time the film starts?","alt":["up","off","over"]},
      {"term":"end up","key":"up","m":"finally be somewhere without planning it","ex":"We got lost and {ended up} in a tiny village.","ex2":"If you don't study, you'll {end up} failing.","alt":["out","off","over"]},
      {"term":"figure out","key":"out","m":"understand or solve something","ex":"I can't {figure out} how this app works.","ex2":"She finally {figured out} the answer.","alt":["up","off","over"]},
      {"term":"get on with","key":"on","m":"have a good relationship with someone","ex":"I {get on well with} my sister.","ex2":"Do you {get on with} your neighbours?","alt":["up","off","over"]}
    ],
    items:[
      {"type":"mc","q":"When I'm stressed, I ___ music to relax.","o":["turn to","end up","find out","break down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>turn to</b> = go to someone or something for help."},
      {"type":"mc","q":"As soon as the book arrived, she ___ it.","o":["dived into","put up with","broke down","set up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>dive into</b> = start doing something with a lot of energy."},
      {"type":"mc","q":"The new shopping centre has ___ local rents.","o":["driven up","figured out","come up with","ended up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>drive up</b> = make prices go higher."},
      {"type":"mc","q":"Young families are being ___ of the city centre.","o":["priced out","figured out","found out","set up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>price out</b> = make something too expensive for someone."},
      {"type":"mc","q":"My dad has ___ running. He goes every morning.","o":["taken up","put up with","broken down","cut down on"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take up</b> = start a new hobby."},
      {"type":"mc","q":"If you don't know a word, ___ in the dictionary.","o":["look it up","set it up","take it up","break it down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>look up</b> = find information in a book or online."},
      {"type":"mc","q":"We need to ___ an idea for the school project.","o":["come up with","put up with","cut down on","turn to"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>come up with</b> = think of an idea."},
      {"type":"mc","q":"I can't ___ my brother's music any more. It's too loud!","o":["put up with","come up with","cut down on","dive into"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>put up with</b> = accept something annoying."},
      {"type":"mc","q":"Our bus ___ on the way to the airport.","o":["broke down","set up","took up","found out"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>break down</b> = stop working (a machine or car)."},
      {"type":"mc","q":"My aunt ___ her own bakery last year.","o":["set up","broke down","found out","turned to"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>set up</b> = start a business or organisation."},
      {"type":"mc","q":"The students ___ a survey about reading habits.","o":["carried out","priced out","broke down","put up with"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>carry out</b> = do a task, a study or an experiment."},
      {"type":"mc","q":"I'm trying to ___ coffee. I drink too much.","o":["cut down on","come up with","put up with","dive into"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>cut down on</b> = do or use less of something."},
      {"type":"mc","q":"How did you ___ about the surprise party?","o":["find out","take up","set up","end up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>find out</b> = discover information."},
      {"type":"mc","q":"We took the wrong train and ___ in Valencia.","o":["ended up","found out","set up","turned to"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>end up</b> = finally be somewhere without planning it."},
      {"type":"mc","q":"Can you help me ___ how to use this printer?","o":["figure out","put up with","end up","break down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>figure out</b> = understand or solve something."},
      {"type":"mc","q":"Do you ___ well with your classmates?","o":["get on","set up","take up","end up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>get on with</b> = have a good relationship with someone."}
    ]
  },
  colloc: {
    entries:[
      {"term":"take action","key":"action","m":"do something to solve a problem","ex":"We need to {take action} before it's too late.","ex2":"The police {took action} quickly.","alt":["act","activity","acting"]},
      {"term":"have an impact on","key":"impact","m":"affect something strongly","ex":"Social media {has a big impact on} teenagers.","ex2":"The new law will {have an impact on} small shops.","alt":["affect","strike","hit"]},
      {"term":"broaden your horizons","key":"horizons","m":"learn about new things and ideas","ex":"Travelling {broadens your horizons}.","ex2":"Learning a language can {broaden your horizons}.","alt":["limits","borders","edges"]},
      {"term":"gain perspective","key":"perspective","m":"see a situation more clearly","ex":"A holiday can help you {gain perspective}.","ex2":"Talking to friends helped me {gain a new perspective}.","alt":["vision","sight","look"]},
      {"term":"make a habit of","key":"habit","m":"start doing something regularly","ex":"I've {made a habit of} walking to work.","ex2":"Don't {make a habit of} arriving late!","alt":["manner","use","way"]},
      {"term":"make an effort","key":"effort","m":"try hard","ex":"Please {make an effort} to arrive on time.","ex2":"She {made a real effort} with her homework.","alt":["try","work","force"]},
      {"term":"keep a promise","key":"promise","m":"do what you said you would do","ex":"It's important to {keep a promise}.","ex2":"She didn't {keep her promise}.","alt":["deal","offer","speech"]},
      {"term":"save time","key":"time","m":"use less time","ex":"Online shopping {saves time}.","ex2":"We took a taxi to {save time}.","alt":["moment","clock","period"]},
      {"term":"raise awareness","key":"awareness","m":"make people know about a problem","ex":"The campaign aims to {raise awareness} of plastic pollution.","ex2":"They organised a concert to {raise awareness} about mental health.","alt":["knowledge","notice","news"]},
      {"term":"meet a deadline","key":"deadline","m":"finish something on time","ex":"We worked all night to {meet the deadline}.","ex2":"If you don't {meet the deadline}, you'll lose points.","alt":["date","limit","end"]},
      {"term":"break a habit","key":"break","m":"stop doing something you always do","ex":"It's hard to {break a habit}.","ex2":"I want to {break the habit} of checking my phone.","alt":["cut","lose","split"]},
      {"term":"solve a problem","key":"solve","m":"find an answer to a problem","ex":"Can you help me {solve this problem}?","ex2":"We need to {solve the problem} quickly.","alt":["answer","repair","respond"]},
      {"term":"reach an agreement","key":"agreement","m":"agree after a discussion","ex":"After hours of talks, they {reached an agreement}.","ex2":"Both sides hope to {reach an agreement} soon.","alt":["agree","agreeing","accept"]},
      {"term":"do your best","key":"best","m":"try as hard as you can","ex":"Don't worry, just {do your best}.","ex2":"I {did my best} in the exam.","alt":["better","most","good"]},
      {"term":"boost the economy","key":"boost","m":"make the economy stronger","ex":"Tourism can {boost the economy}.","ex2":"The government wants to {boost the economy}.","alt":["rise","raise","increase"]},
      {"term":"create jobs","key":"jobs","m":"give people new work","ex":"The new factory will {create 200 jobs}.","ex2":"Tourism {creates jobs} for local people.","alt":["works","employs","labours"]}
    ],
    items:[
      {"type":"mc","q":"If we don't ___ soon, the river will be completely polluted.","o":["take action","keep a promise","do our best","save time"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take action</b> = do something to solve a problem."},
      {"type":"mc","q":"Mobile phones have ___ the way we communicate.","o":["had a huge impact on","made an effort","met a deadline","saved time"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>have an impact on</b> = affect something strongly."},
      {"type":"mc","q":"Living abroad really ___. You learn so much.","o":["broadens your horizons","meets a deadline","solves a problem","keeps a promise"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>broaden your horizons</b> = learn about new things and ideas."},
      {"type":"mc","q":"Taking a break from work helped him ___.","o":["gain perspective","reach an agreement","raise awareness","create jobs"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>gain perspective</b> = see a situation more clearly."},
      {"type":"mc","q":"She has ___ reading for 20 minutes every night.","o":["made a habit of","kept a promise","met a deadline","broken a habit"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>make a habit of</b> = start doing something regularly."},
      {"type":"mc","q":"If you want to improve, you have to ___.","o":["make an effort","create jobs","boost the economy","reach an agreement"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>make an effort</b> = try hard."},
      {"type":"mc","q":"You said you would help me. Please ___.","o":["keep your promise","save time","raise awareness","meet the deadline"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>keep a promise</b> = do what you said you would do."},
      {"type":"mc","q":"Let's take the motorway to ___.","o":["save time","raise awareness","reach an agreement","broaden your horizons"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>save time</b> = use less time."},
      {"type":"mc","q":"The charity runs a campaign to ___ of homelessness.","o":["raise awareness","make a habit","gain perspective","do your best"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>raise awareness</b> = make people know about a problem."},
      {"type":"mc","q":"I finished the essay at midnight, just in time to ___.","o":["meet the deadline","break a habit","keep a promise","boost the economy"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>meet a deadline</b> = finish something on time."},
      {"type":"mc","q":"Biting your nails is a bad habit. It's difficult to ___.","o":["break the habit","meet the deadline","create jobs","reach an agreement"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>break a habit</b> = stop doing something you always do."},
      {"type":"mc","q":"The engineer worked all day to ___ with the heating.","o":["solve the problem","reach an agreement","raise awareness","keep a promise"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>solve a problem</b> = find an answer to a problem."},
      {"type":"mc","q":"After a long discussion, the two companies ___.","o":["reached an agreement","broke a habit","created jobs","boosted the economy"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>reach an agreement</b> = agree after a discussion."},
      {"type":"mc","q":"Don't worry about the result. Just ___.","o":["do your best","save time","create jobs","meet a deadline"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>do your best</b> = try as hard as you can."},
      {"type":"mc","q":"The new stadium will ___ for 300 local people.","o":["create jobs","boost the economy","raise awareness","solve a problem"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>create jobs</b> = give people new work."},
      {"type":"mc","q":"Lower taxes can help to ___.","o":["boost the economy","keep a promise","meet a deadline","break a habit"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>boost the economy</b> = make the economy stronger."}
    ]
  },
  fixed: {
    entries:[
      {"term":"cope with","key":"with","m":"deal successfully with a difficult situation","ex":"She {copes with} stress by doing yoga.","ex2":"How do you {cope with} so much homework?","alt":["to","for","at"]},
      {"term":"lead to","key":"to","m":"cause","ex":"Too much screen time can {lead to} sleep problems.","ex2":"The mistake {led to} a serious accident.","alt":["in","at","for"]},
      {"term":"demand for","key":"for","m":"how much people want something","ex":"There is a high {demand for} electric cars.","ex2":"The {demand for} tickets was huge.","alt":["of","on","to"]},
      {"term":"rely on","key":"on","m":"need and trust someone or something","ex":"You can always {rely on} me.","ex2":"Many people {rely on} their phones.","alt":["in","to","at"]},
      {"term":"in common","key":"common","m":"shared interests or qualities","ex":"My sister and I have a lot {in common}.","ex2":"We don't have much {in common}.","alt":["same","similar","equal"]},
      {"term":"on average","key":"on","m":"usually; the normal amount","ex":"People check their phones 90 times a day {on average}.","ex2":"The journey takes two hours {on average}.","alt":["in","at","by"]},
      {"term":"at risk","key":"at","m":"in danger","ex":"These animals are {at risk} of disappearing.","ex2":"Children who don't sleep enough are {at risk}.","alt":["in","on","under"]},
      {"term":"in addition to","key":"addition","m":"as well as","ex":"{In addition to} English, she speaks Italian.","ex2":"{In addition to} the price, you pay a tax.","alt":["add","adding","plus"]},
      {"term":"according to","key":"According","m":"as said by","ex":"{According to} the news, it will snow.","ex2":"{According to} my teacher, the test is easy.","alt":["Regarding","Depending","Following"]},
      {"term":"instead of","key":"instead","m":"in the place of","ex":"Let's walk {instead of} taking the bus.","ex2":"I had tea {instead of} coffee.","alt":["rather","except","besides"]},
      {"term":"in favour of","key":"favour","m":"supporting an idea","ex":"Most students are {in favour of} longer holidays.","ex2":"I'm not {in favour of} the new rules.","alt":["support","agree","side"]},
      {"term":"on time","key":"on","m":"at the correct time","ex":"The train arrived {on time}.","ex2":"Please hand in your homework {on time}.","alt":["at","by","with"]},
      {"term":"at first","key":"at","m":"at the beginning","ex":"I didn't like the city {at first}.","ex2":"It was difficult {at first}, but it got easier.","alt":["in","on","by"]},
      {"term":"for instance","key":"for","m":"for example","ex":"Some fruits, {for instance} oranges, have a lot of vitamin C.","ex2":"There are many ways to save money: cooking at home, {for instance}.","alt":["in","by","as"]},
      {"term":"out of date","key":"out","m":"old; not modern or not valid","ex":"This map is {out of date}.","ex2":"Your passport is {out of date}.","alt":["off","over","past"]},
      {"term":"by chance","key":"by","m":"without planning it","ex":"We met {by chance} at the station.","ex2":"I found the café {by chance}.","alt":["in","on","with"]}
    ],
    items:[
      {"type":"mc","q":"She ___ stress by going for long walks.","o":["copes with","leads to","relies on","depends on"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>cope with</b> = deal successfully with a difficult situation."},
      {"type":"mc","q":"Eating too much sugar can ___ health problems.","o":["lead to","cope with","rely on","be in favour of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>lead to</b> = cause."},
      {"type":"mc","q":"There's a growing ___ online classes.","o":["demand for","instead of","according to","in favour of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>demand for</b> = how much people want something."},
      {"type":"mc","q":"My best friend and I have a lot ___.","o":["in common","on average","at risk","by chance"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in common</b> = shared interests or qualities."},
      {"type":"mc","q":"___, teenagers sleep seven hours a night.","o":["On average","In common","At risk","Out of date"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>on average</b> = usually; the normal amount."},
      {"type":"mc","q":"Polar bears are ___ because the ice is melting.","o":["at risk","in common","on time","by chance"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at risk</b> = in danger."},
      {"type":"mc","q":"___ the main course, there's a dessert and coffee.","o":["In addition to","According to","In common","On average"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in addition to</b> = as well as."},
      {"type":"mc","q":"___ the weather forecast, it's going to be sunny.","o":["According to","In addition to","Instead of","In favour of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>according to</b> = as said by."},
      {"type":"mc","q":"Why don't we cycle ___ taking the car?","o":["instead of","according to","in addition to","out of date"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>instead of</b> = in the place of."},
      {"type":"mc","q":"Most parents are ___ the new school timetable.","o":["in favour of","instead of","according to","out of date"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in favour of</b> = supporting an idea."},
      {"type":"mc","q":"The plane landed ___, at exactly 6 o'clock.","o":["on time","at first","by chance","at risk"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>on time</b> = at the correct time."},
      {"type":"mc","q":"___ I found the work hard, but now I enjoy it.","o":["At first","On time","By chance","For instance"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at first</b> = at the beginning."},
      {"type":"mc","q":"Some sports, ___ tennis, can be played all year.","o":["for instance","at first","by chance","on average"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>for instance</b> = for example."},
      {"type":"mc","q":"Don't use that guidebook. It's ___.","o":["out of date","on time","in common","by chance"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>out of date</b> = old; not modern or not valid."},
      {"type":"mc","q":"We didn't plan it. We met ___ in a café.","o":["by chance","on time","at first","on average"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>by chance</b> = without planning it."},
      {"type":"mc","q":"You can always ___ me. I'll never let you down.","o":["rely on","cope with","lead to","demand for"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>rely on</b> = need and trust someone or something."}
    ]
  },
  tests: [
    { title:"A new hobby",
      body:"Last year I decided to [1] painting. [2] I wasn't very good, but I [3] every day and slowly got better. Painting helps me [4] stress after work. My sister and I have a lot [5], so now she paints with me. [6] my teacher, I'm ready for my first exhibition!",
      gaps:[
        {"k":"phrasal","t":"take up","o":["take up","put up with","end up","break down"]},
        {"k":"fixed","t":"at first","o":["At first","On time","By chance","For instance"]},
        {"k":"colloc","t":"make an effort","o":["made an effort","broke a habit","met a deadline","created jobs"]},
        {"k":"fixed","t":"cope with","o":["cope with","lead to","demand for","rely on"]},
        {"k":"fixed","t":"in common","o":["in common","on average","at risk","on time"]},
        {"k":"fixed","t":"according to","o":["According to","Instead of","In addition to","In favour of"]}
      ]},
    { title:"Our town and tourism",
      body:"Tourism has [1] our small town. It has [2] for young people, and new shops have opened. However, it has also [3] house prices, and some families have been [4] of the centre. The council has promised to [5] before the problem gets worse. Most residents are [6] a tourist tax.",
      gaps:[
        {"k":"colloc","t":"have an impact on","o":["had a huge impact on","made a habit of","met a deadline","done its best"]},
        {"k":"colloc","t":"create jobs","o":["created jobs","saved time","broken a habit","met a deadline"]},
        {"k":"phrasal","t":"drive up","o":["driven up","figured out","ended up","set up"]},
        {"k":"phrasal","t":"price out","o":["priced out","found out","figured out","looked up"]},
        {"k":"colloc","t":"take action","o":["take action","keep a promise","break a habit","gain perspective"]},
        {"k":"fixed","t":"in favour of","o":["in favour of","instead of","according to","in common"]}
      ]},
    { title:"Three study tips",
      body:"These tips will help you [1] when you study. First, [2] reading for ten minutes every day. If you don't know a word, [3] in a dictionary. Second, [4] your phone while you study, because it's very distracting. Third, don't study alone: you can always [5] a friend for help. And remember to hand in your homework [6]!",
      gaps:[
        {"k":"colloc","t":"save time","o":["save time","create jobs","boost the economy","reach an agreement"]},
        {"k":"colloc","t":"make a habit of","o":["make a habit of","come up with","break down","figure out"]},
        {"k":"phrasal","t":"look up","o":["look it up","set it up","take it up","break it down"]},
        {"k":"phrasal","t":"cut down on","o":["cut down on","come up with","get on with","dive into"]},
        {"k":"fixed","t":"rely on","o":["rely on","cope with","lead to","demand for"]},
        {"k":"fixed","t":"on time","o":["on time","at first","by chance","at risk"]}
      ]}
  ]
};

const CLASS_2026_10_28 = {
  date: "2026-10-28",
  grammar: [
    { id:"rel", title:"Relative clauses",
      explain:`
<section><h3>Defining</h3>
<p>Says WHICH person or thing.</p>
<p class="exs">The girl <b>who sits next to me</b> is Italian.</p>
<ul><li>No commas.</li><li>You can use <b>that</b>.</li><li>Object? You can drop the pronoun:<br><i>The film (that) we saw was great.</i></li></ul></section>
<section><h3>Non-defining</h3>
<p>Extra information.</p>
<p class="exs">My sister, <b>who lives in Paris</b>, is a nurse.</p>
<ul><li>Always between commas.</li><li>Never <b>that</b>.</li><li>Never drop the pronoun.</li></ul></section>
<section><h3>Which pronoun?</h3>
<dl class="pairs">
<dt>who</dt><dd>people<i>the man who called</i></dd>
<dt>which</dt><dd>things, animals<i>the bike which I bought</i></dd>
<dt>that</dt><dd>people or things · defining only<i>the book that you lent me</i></dd>
<dt>whose</dt><dd>possession<i>the girl whose phone was stolen</i></dd>
<dt>where</dt><dd>places<i>the town where I grew up</i></dd>
<dt>when</dt><dd>times<i>the day when we met</i></dd>
<dt>whom</dt><dd>people after a preposition<i>the people to whom I spoke</i></dd>
</dl></section>
<section><h3>which = the whole idea</h3>
<p>It can refer to everything before it.</p>
<p class="exs">He failed the exam, <b>which</b> surprised everyone.</p>
<p>Always after a comma.</p></section>
<section><h3>With prepositions</h3>
<p class="exs">the house (which) I live <b>in</b> → informal</p>
<p class="exs">the house <b>in which</b> I live → formal</p>
<p class="exs">30 students, <b>most of whom</b> were Italian</p></section>`,
      items:[
        {"type":"mc","q":"The woman ___ helped me was really kind.","o":["who","which","whose","where"],"h":"A person.","e":"<b>who</b> for people."},
        {"type":"mc","q":"This is the restaurant ___ we had our first date.","o":["where","which","who","whose"],"h":"A place + full clause.","e":"<b>where</b>."},
        {"type":"mc","q":"I have a friend ___ father is a famous chef.","o":["whose","who","who's","which"],"h":"The father belongs to the friend.","e":"<b>whose</b> father."},
        {"type":"mc","q":"My bike, ___ I bought second-hand, is very fast.","o":["which","that","what","who"],"h":"Commas + thing.","e":"Non-defining → <b>which</b>."},
        {"type":"mc","q":"He forgot to call his mum, ___ upset her a lot.","o":["which","that","what","it"],"h":"The relative refers to the whole first idea.","e":"Whole-clause <b>which</b>."},
        {"type":"mc","q":"The bus broke down, ___ meant we arrived two hours late.","o":["which","that","what","so"],"h":"Comma + refers to the whole event.","e":"<b>which</b> meant…"},
        {"type":"mc","q":"She has written four novels, two of ___ have won prizes.","o":["which","them","that","whom"],"h":"Preposition + ? for things.","e":"two of <b>which</b>."},
        {"type":"mc","q":"I'll never forget the day ___ I passed my driving test.","o":["when","which","where","whose"],"h":"Time.","e":"the day <b>when</b>."},
        {"type":"mc","q":"The people ___ we spoke to were very helpful.","o":["who","whose","which","what"],"h":"People, defining clause.","e":"<b>who</b> (also: that, whom)."},
        {"type":"mc","q":"The library has thousands of books, most of ___ are in English.","o":["which","whom","them","that"],"h":"most of + ? for things.","e":"most of <b>which</b>."},
        {"type":"mc","q":"The man ___ lives next door is a firefighter.","o":["who","which","whose","where"],"h":"A person, no commas.","e":"<b>who / that</b>."},
        {"type":"mc","q":"That's the shop ___ I bought my trainers.","o":["where","which","who","whose"],"h":"A place.","e":"<b>where</b>."},
        {"type":"mc","q":"I met a girl ___ brother plays for Barcelona.","o":["whose","who","who's","which"],"h":"Possession.","e":"<b>whose</b>."},
        {"type":"mc","q":"Our flight was cancelled, ___ was really annoying.","o":["which","that","what","who"],"h":"Refers to the whole previous idea.","e":"<b>which</b>."},
        {"type":"mc","q":"Paris, ___ is the capital of France, is visited by millions.","o":["which","that","what","where"],"h":"Commas + thing.","e":"<b>which</b> (never 'that' with commas)."},
        {"type":"mc","q":"The phone takes only an hour to charge, ___ is very convenient.","o":["which","that","what","it"],"h":"Comment on the whole idea.","e":"<b>which</b>."},
        {"type":"mc","q":"There were 30 students, most of ___ came from Italy.","o":["whom","who","them","which"],"h":"Preposition + people.","e":"most of <b>whom</b>."},
        {"type":"mc","q":"2020 was the year in ___ everything changed.","o":["which","that","when","what"],"h":"Preposition + ? (thing).","e":"in <b>which</b>."},
        {"type":"mc","q":"She missed the last bus, ___ meant she had to walk home.","o":["which","that","what","so"],"h":"A relative that refers to the whole first part of the sentence.","e":"<b>which</b> = the fact that she missed the bus."},
        {"type":"mc","q":"The concert was cancelled, ___ disappointed thousands of fans.","o":["which","that","what","it"],"h":"After a comma, referring to the whole event.","e":"<b>which</b>. <i>That</i> can't follow a comma."}
      ]},
    { id:"part", title:"Reduced relative clauses",
      explain:`
<section><h3>What are they?</h3>
<p>Short relative clauses.</p>
<p>We remove <b>who / which / that + be</b>.</p></section>
<section><h3>Active → -ing</h3>
<p class="exs">the man <s>who is</s> <b>standing</b> there</p>
<p class="exs">anyone <s>who wants</s> <b>wanting</b> to join</p></section>
<section><h3>Passive → past participle</h3>
<p class="exs">the photos <s>that were</s> <b>taken</b> in Rome</p>
<p class="exs">the money <s>which was</s> <b>raised</b></p></section>
<section><h3>Learn these</h3>
<dl class="pairs">
<dt>left</dt><dd>= remaining<i>There's no milk left.</i></dd>
<dt>involved</dt><dd><i>the people involved</i></dd>
<dt>mentioned</dt><dd><i>the problems mentioned</i></dd>
</dl></section>
<section><h3>first / last / only + to</h3>
<p class="exs">She was the first person <b>to arrive</b>.</p></section>
<section><h3>Careful</h3>
<p class="exs no">The girl stayed at home is my sister. ✗</p>
<p class="exs">The girl <b>who stayed</b> at home is my sister. ✓</p></section>`,
      items:[
        {"type":"mc","q":"The girl ___ in the corner is my sister.","o":["standing","stood","stands","is standing"],"h":"Active, shortened.","e":"girl <b>standing</b>."},
        {"type":"mc","q":"I love the photos ___ at your wedding.","o":["taken","taking","took","take"],"h":"The photos were taken.","e":"photos <b>taken</b> – passive."},
        {"type":"mc","q":"There's only one sandwich ___ – do you want it?","o":["left","remained","stayed","kept"],"h":"= remaining.","e":"one sandwich <b>left</b>."},
        {"type":"mc","q":"Anyone ___ to join the club should email the teacher.","o":["wanting","wanted","wants","want"],"h":"Active: people who want.","e":"anyone <b>wanting</b> = anyone who wants."},
        {"type":"mc","q":"The car ___ outside belongs to my neighbour.","o":["parked","parking","park","is parked"],"h":"The car was parked (by someone).","e":"car <b>parked</b> outside."},
        {"type":"mc","q":"There are only two teams ___ in the competition now.","o":["left","remained","stayed","kept"],"h":"Only one of these works as a participle with this meaning.","e":"two teams <b>left</b> = remaining."},
        {"type":"mc","q":"The problems ___ in the report are quite serious.","o":["mentioned","mentioning","mention","mentions"],"h":"The problems were mentioned.","e":"problems <b>mentioned</b>."},
        {"type":"mc","q":"All the people ___ in the accident were taken to hospital.","o":["involved","involving","involve","involves"],"h":"Fixed: people ___ (= who were part of it).","e":"people <b>involved</b>."},
        {"type":"mc","q":"The bridge ___ the two towns was opened in 1995.","o":["connecting","connected","connects","is connecting"],"h":"The bridge connects them (active).","e":"bridge <b>connecting</b>."},
        {"type":"mc","q":"Students ___ to take part in the trip must pay by Friday.","o":["hoping","hoped","hope","are hoping"],"h":"Active: students who hope.","e":"students <b>hoping</b>."},
        {"type":"mc","q":"Is there any coffee ___ or did you drink it all?","o":["left","remained","stayed","kept"],"h":"= remaining.","e":"any coffee <b>left</b>."},
        {"type":"mc","q":"The man ___ to my mum is my teacher.","o":["talking","talked","talks","is talking"],"h":"Active, -ing form of 'talk'.","e":"<b>talking</b>."},
        {"type":"mc","q":"The dress ___ by the singer was sold for €10,000.","o":["worn","wearing","wore","wears"],"h":"Passive: past participle of 'wear'.","e":"<b>worn</b>."},
        {"type":"mc","q":"The books ___ on the table are mine.","o":["lying","lain","lie","lay"],"h":"Active, -ing form of 'lie'.","e":"<b>lying</b>."},
        {"type":"mc","q":"Only three teams are ___ in the competition now.","o":["left","remained","stayed","kept"],"h":"= still remaining.","e":"<b>left</b>."},
        {"type":"mc","q":"The money ___ from the concert will go to charity.","o":["raised","raising","rose","raises"],"h":"The money was raised.","e":"<b>raised</b>."},
        {"type":"mc","q":"The workers ___ in the project had to stay late.","o":["involved","involving","involve","involves"],"h":"People who were part of it.","e":"<b>involved</b>."},
        {"type":"mc","q":"Visitors ___ the museum must leave their bags at reception.","o":["entering","entered","enter","enters"],"h":"Active: visitors who enter.","e":"<b>entering</b>."},
        {"type":"mc","q":"There were only three cakes ___ when we arrived.","o":["left","remained","stayed","kept"],"h":"Which word can mean 'remaining' after a noun?","e":"three cakes <b>left</b>."},
        {"type":"mc","q":"All the food ___ after the party went to a local charity.","o":["left","remained","stayed","kept"],"h":"The food that was still there.","e":"the food <b>left</b> (also: remaining)."}
      ]},
    { id:"pass", title:"The passive",
      explain:`
<section><h3>When?</h3>
<ul><li>The action is more important than the person.</li><li>We don't know who did it.</li></ul></section>
<section><h3>be + past participle</h3>
<dl class="pairs">
<dt>present</dt><dd>is / are <b>made</b></dd>
<dt>present cont.</dt><dd>is / are <b>being made</b></dd>
<dt>past</dt><dd>was / were <b>made</b></dd>
<dt>past cont.</dt><dd>was / were <b>being made</b></dd>
<dt>present perfect</dt><dd>has / have <b>been made</b></dd>
<dt>past perfect</dt><dd>had <b>been made</b></dd>
<dt>future</dt><dd>will <b>be made</b></dd>
<dt>modals</dt><dd>can / must <b>be made</b></dd>
</dl>
<p>Who did it? Add <b>by</b>.</p>
<p class="exs">The book was written <b>by</b> a teenager.</p></section>
<section><h3>It is said that…</h3>
<p>With: say, believe, think, expect, know.</p>
<p class="exs"><b>It is said that</b> he is rich.</p>
<p class="exs"><b>He is said to be</b> rich. → now</p>
<p class="exs"><b>He is said to have earned</b> millions. → past</p></section>
<section><h3>have something done</h3>
<p>Someone else does it for you.</p>
<p class="exs">I <b>had my hair cut</b>.</p></section>
<section><h3>Fixed passives</h3>
<ul><li>be born</li><li>be made of</li><li>be supposed to</li><li>be knocked out of (a competition)</li></ul></section>`,
      items:[
        {"type":"mc","q":"English ___ spoken all over the world.","o":["is","are","has","does"],"h":"Singular subject, present.","e":"<b>is</b> spoken."},
        {"type":"mc","q":"The castle was ___ in the 12th century.","o":["built","build","building","builded"],"h":"Past participle.","e":"was <b>built</b>."},
        {"type":"mc","q":"The results will ___ announced on Friday.","o":["be","been","being","is"],"h":"will + ?","e":"will <b>be</b> announced."},
        {"type":"mc","q":"It is ___ that the new park will open in May.","o":["expected","expecting","expect","expects"],"h":"It is + past participle + that.","e":"It is <b>expected</b> that."},
        {"type":"mc","q":"My bike has ___ stolen!","o":["been","be","being","was"],"h":"has + ? + past participle.","e":"has <b>been</b> stolen."},
        {"type":"mc","q":"It is widely ___ that exercise improves your mood.","o":["believed","believing","belief","believe"],"h":"Reporting verb in the passive.","e":"It is widely <b>believed</b>."},
        {"type":"mc","q":"Spain were ___ out of the tournament in the semi-final.","o":["knocked","beaten","lost","pushed"],"h":"Fixed phrase: be ___ out of a competition.","e":"be <b>knocked out of</b> = be eliminated."},
        {"type":"mc","q":"The singer is thought ___ millions from her last tour.","o":["to have earned","to earn","earning","that she earned"],"h":"is thought + to + PAST action.","e":"is thought <b>to have earned</b> – past."},
        {"type":"mc","q":"Students ___ supposed to switch off their phones in class.","o":["are","have","do","get"],"h":"be supposed to.","e":"are <b>supposed</b> to."},
        {"type":"mc","q":"The road ___ repaired since last winter.","o":["hasn't been","wasn't","isn't being","didn't"],"h":"'since' → present perfect.","e":"<b>hasn't been</b> repaired since…"},
        {"type":"mc","q":"This cake ___ made by my grandmother yesterday.","o":["was","has","is","did"],"h":"Past passive.","e":"<b>was</b> made."},
        {"type":"mc","q":"Cars ___ made in this factory since 1970.","o":["have been","were","are","had"],"h":"since → present perfect: ___ been made.","e":"<b>have</b> been made."},
        {"type":"mc","q":"The winner will ___ given a prize of €500.","o":["be","been","being","is"],"h":"will + ?","e":"will <b>be</b> given."},
        {"type":"mc","q":"It ___ said that the house is haunted.","o":["is","has","does","says"],"h":"Impersonal passive, present.","e":"It <b>is</b> said that."},
        {"type":"mc","q":"The roads are ___ cleaned right now, so you can't park here.","o":["being","been","be","having"],"h":"Continuous passive.","e":"are <b>being</b> cleaned."},
        {"type":"mc","q":"It ___ predicted that prices will rise next year.","o":["is","has","does","are"],"h":"It ___ predicted that…","e":"It <b>is</b> predicted (also: was / has been)."},
        {"type":"mc","q":"The actor is believed ___ be living in Australia now.","o":["to","that","for","of"],"h":"is believed + ? + infinitive.","e":"is believed <b>to</b> be."},
        {"type":"mc","q":"Our school team was knocked ___ of the cup in the first round.","o":["out","off","down","over"],"h":"be knocked ___ of.","e":"knocked <b>out</b> of."},
        {"type":"mc","q":"It ___ expected that the new metro line will open next spring.","o":["is","has","does","was being"],"h":"It + be + past participle + that.","e":"It <b>is</b> expected that."},
        {"type":"mc","q":"It is ___ that the castle was built by the Romans.","o":["believed","believing","believe","belief"],"h":"Past participle of the verb in brackets.","e":"It is <b>believed</b> that."},
        {"type":"mc","q":"Our team was ___ out of the cup by a much smaller club.","o":["knocked","hit","banned","taken"],"h":"be ___ out of a competition = be eliminated.","e":"be <b>knocked out</b> of."}
      ]},
    { id:"link", title:"Linkers",
      explain:`
<section><h3>First: what comes after?</h3>
<dl class="pairs">
<dt>clause</dt><dd>subject + verb<i>because <b>it was</b> raining</i></dd>
<dt>noun / -ing</dt><dd><i>because of <b>the rain</b></i></dd>
</dl></section>
<section><h3>Cause</h3>
<dl class="pairs">
<dt>+ clause</dt><dd>because · as · since</dd>
<dt>+ noun</dt><dd>because of · due to · owing to</dd>
</dl>
<p class="exs">We stayed in <b>because</b> it was raining.</p>
<p class="exs">The match was cancelled <b>due to</b> the rain.</p>
<p><b>thanks to</b> = because of, but positive.</p></section>
<section><h3>Contrast</h3>
<dl class="pairs">
<dt>+ clause</dt><dd>although · though · even though</dd>
<dt>+ noun</dt><dd>despite · in spite of</dd>
</dl>
<p class="exs"><b>Although</b> it was cold, we swam.</p>
<p class="exs"><b>Despite</b> the cold, we swam.</p></section>
<section><h3>Two sentences</h3>
<p><b>However, · Nevertheless, · On the other hand,</b></p>
<p>New sentence + comma.</p>
<p class="exs">It was cheap. <b>However,</b> it broke in a week.</p></section>
<section><h3>Result</h3>
<p>so · therefore · as a result</p>
<p class="exs">It was <b>so</b> cold <b>that</b> we stayed in.</p></section>
<section><h3>Purpose</h3>
<dl class="pairs">
<dt>+ verb</dt><dd>to · in order to<i>I left early <b>to</b> catch the bus.</i></dd>
<dt>+ clause</dt><dd>so that<i>I left early <b>so that</b> I could catch the bus.</i></dd>
</dl></section>`,
      items:[
        {"type":"mc","q":"We couldn't play tennis ___ the rain.","o":["because of","because","although","so"],"h":"'the rain' = noun.","e":"<b>because of</b> + noun."},
        {"type":"mc","q":"I went to bed early ___ I was very tired.","o":["because","because of","due to","despite"],"h":"Subject + verb after the gap.","e":"<b>because</b> + clause."},
        {"type":"mc","q":"___ it was expensive, they bought the car.","o":["Although","Despite","Because of","However"],"h":"Contrast + clause.","e":"<b>Although</b> + clause."},
        {"type":"mc","q":"___ the cold, the children played outside all afternoon.","o":["Despite","Although","Because","Even though"],"h":"Contrast + noun.","e":"<b>Despite</b> + noun."},
        {"type":"mc","q":"The museum is closed ___ repairs to the roof.","o":["due to","because","since","although"],"h":"'repairs' = noun.","e":"<b>due to</b> + noun."},
        {"type":"mc","q":"___ to the volunteers, the festival was a huge success.","o":["Thanks","Due","Owing","Because"],"h":"Positive result, and the gap is followed by 'to'.","e":"<b>Thanks to</b> – positive cause."},
        {"type":"mc","q":"The train was delayed ___ a technical problem.","o":["owing to","because","even though","so that"],"h":"'a technical problem' = noun.","e":"<b>owing to</b> + noun."},
        {"type":"mc","q":"In ___ of the noise, I managed to sleep.","o":["spite","despite","although","even"],"h":"In ___ of = despite.","e":"In <b>spite</b> of."},
        {"type":"mc","q":"The hotel was lovely. ___, the food was disappointing.","o":["However","Although","Despite","Because"],"h":"New sentence, contrast, followed by a comma.","e":"<b>However,</b> + new sentence."},
        {"type":"mc","q":"___ he had trained hard, he didn't win the race.","o":["Even though","In spite of","Due to","Because of"],"h":"Clause after the gap.","e":"<b>Even though</b> + clause."},
        {"type":"mc","q":"I didn't go to school yesterday ___ I had a fever.","o":["because","because of","due to","despite"],"h":"Cause + clause.","e":"<b>because / as / since</b>."},
        {"type":"mc","q":"The match was cancelled because ___ the snow.","o":["of","to","for","from"],"h":"because ___ + noun.","e":"because <b>of</b>."},
        {"type":"mc","q":"___ she studied a lot, she failed the exam.","o":["Although","Despite","However","Because of"],"h":"Contrast + clause (one word).","e":"<b>Although / Though</b>."},
        {"type":"mc","q":"The flight was delayed due ___ bad weather.","o":["to","of","for","by"],"h":"due ___ + noun.","e":"due <b>to</b>."},
        {"type":"mc","q":"We enjoyed the trip ___ the long queues.","o":["despite","although","even though","however"],"h":"Contrast + noun (one word).","e":"<b>despite</b>."},
        {"type":"mc","q":"The concert was cancelled ___ to the singer's illness.","o":["due","because","since","thanks"],"h":"Cause + to + noun (negative).","e":"<b>due / owing</b> to."},
        {"type":"mc","q":"In spite ___ feeling nervous, she gave a brilliant speech.","o":["of","to","for","from"],"h":"In spite ___ + -ing.","e":"In spite <b>of</b>."},
        {"type":"mc","q":"The phone is cheap. ___, the battery doesn't last long.","o":["However","Although","Despite","Even though"],"h":"New sentence, contrast, comma.","e":"<b>However</b>,"},
        {"type":"mc","q":"The road was closed ___ to a serious accident.","o":["due","because","since","thanks"],"h":"Which word goes with 'to + noun' for a negative cause?","e":"<b>due to</b> + noun. <i>Thanks to</i> is for positive results."},
        {"type":"mc","q":"The match was postponed ___ to heavy snow.","o":["owing","because","since","despite"],"h":"One word before 'to' that means 'because of'.","e":"<b>due / owing</b> to."}
      ]},
    { id:"deg", title:"Degree words: enough, too, so, such",
      explain:`
<section><h3>Before an adjective</h3>
<p class="scale">a bit → fairly → quite → very → extremely</p>
<p class="exs"><b>fairly</b> easy · <b>reasonably</b> fit</p>
<p>Strong adjectives → <b>absolutely</b></p>
<p class="exs"><b>absolutely</b> amazing ✓ · very amazing ✗</p></section>
<section><h3>Before a comparative</h3>
<p>much · far · a lot · a bit</p>
<p class="exs"><b>much</b> cheaper ✓ · very cheaper ✗</p></section>
<section><h3>Before a number</h3>
<p>about · around · roughly · nearly · over</p>
<p class="exs"><b>about</b> 20 km</p></section>
<section><h3>enough</h3>
<dl class="pairs">
<dt>adjective + enough</dt><dd><i>old <b>enough</b></i></dd>
<dt>enough + noun</dt><dd><i><b>enough</b> time</i></dd>
</dl></section>
<section><h3>too</h3>
<dl class="pairs">
<dt>too + adjective</dt><dd><i><b>too</b> hot to drink</i></dd>
<dt>too much</dt><dd>+ uncountable<i>too much sugar</i></dd>
<dt>too many</dt><dd>+ countable<i>too many people</i></dd>
</dl></section>
<section><h3>so / such</h3>
<dl class="pairs">
<dt>so</dt><dd>+ adjective<i><b>so</b> tired</i></dd>
<dt>such a</dt><dd>+ adjective + noun<i><b>such a</b> long day</i></dd>
</dl>
<p class="exs">It was <b>so</b> cold <b>that</b> we stayed in.</p></section>`,
      items:[
        {"type":"mc","q":"Is the water warm ___ to swim in?","o":["enough","too","so","very"],"h":"Position: after the adjective.","e":"warm <b>enough</b> to swim."},
        {"type":"mc","q":"The bag weighs ___ 15 kilos.","o":["about","fairly","quite","enough"],"h":"There's a number.","e":"<b>about</b> 15 kilos."},
        {"type":"mc","q":"It was ___ cold that we stayed inside all day.","o":["so","such","too","enough"],"h":"Adjective alone + that.","e":"<b>so</b> cold that…"},
        {"type":"mc","q":"We had ___ a great time at the party!","o":["such","so","too","very"],"h":"a + adjective + noun.","e":"<b>such</b> a great time."},
        {"type":"mc","q":"He's ___ young to watch that film – it's for over-18s.","o":["too","enough","such","so"],"h":"There's a problem: he can't watch it.","e":"<b>too</b> young to…"},
        {"type":"mc","q":"You don't need to be a professional, but you must be ___ good at swimming.","o":["reasonably","approximately","enough","about"],"h":"Degree adverb before an adjective.","e":"<b>reasonably</b> good = fairly good."},
        {"type":"mc","q":"There weren't ___ chairs for everyone, so some people stood.","o":["enough","too","so","such"],"h":"Before a noun.","e":"<b>enough</b> + noun."},
        {"type":"mc","q":"The castle is ___ 800 years old.","o":["roughly","fairly","rather","pretty"],"h":"Number again.","e":"<b>roughly</b> = about, with numbers."},
        {"type":"mc","q":"The exam was ___ easier than I expected.","o":["much","very","so","too"],"h":"Which word can go before a comparative (-er)?","e":"<b>much / far / a lot</b> + comparative. Not <i>very</i>."},
        {"type":"mc","q":"The instructions were ___ complicated that nobody understood them.","o":["so","such","too","enough"],"h":"Adjective + that, no noun.","e":"<b>so</b> complicated that."},
        {"type":"mc","q":"I can't reach the top shelf. I'm not tall ___.","o":["enough","too","so","such"],"h":"Adjective + ?","e":"tall <b>enough</b>."},
        {"type":"mc","q":"It was ___ a long journey that the children fell asleep.","o":["such","so","too","very"],"h":"a + adjective + noun + that.","e":"<b>such</b> a long journey."},
        {"type":"mc","q":"This coffee is ___ strong for me – can I have some milk?","o":["too","enough","such","so much"],"h":"More than I like.","e":"<b>too</b> strong."},
        {"type":"mc","q":"The concert was ___ loud that my ears hurt.","o":["so","such","too","enough"],"h":"Adjective + that.","e":"<b>so</b> loud that."},
        {"type":"mc","q":"Have we got ___ time to visit the museum before lunch?","o":["enough","too","so","such"],"h":"Before a noun.","e":"<b>enough</b> time."},
        {"type":"mc","q":"The hotel was ___ cheaper than the one we stayed in last year.","o":["much","very","so","too"],"h":"An intensifier before a comparative.","e":"<b>much / far</b> cheaper."},
        {"type":"mc","q":"The new stadium can hold ___ 60,000 people.","o":["about","fairly","quite","enough"],"h":"A word that goes before a number.","e":"<b>about / around / approximately</b> 60,000."},
        {"type":"mc","q":"She was ___ tired to finish her homework, so she went to bed.","o":["too","so","such","enough"],"h":"too + adj + to.","e":"<b>too</b> tired to."},
        {"type":"mc","q":"You don't need to be an expert, but you should be ___ confident with computers.","o":["fairly","about","enough","approximately"],"h":"A degree word before an adjective.","e":"<b>fairly</b> confident. <i>About</i> goes with numbers; <i>enough</i> goes after."},
        {"type":"mc","q":"The bridge is ___ 300 metres long.","o":["roughly","fairly","reasonably","enough"],"h":"There's a number.","e":"<b>roughly</b> = about, with numbers."},
        {"type":"mc","q":"He isn't old ___ to drive yet.","o":["enough","too","so","such"],"h":"Adjective + ?","e":"old <b>enough</b>."}
      ]}
  ],
  phrasal: {
    entries:[
      {"term":"turn up","key":"up","m":"arrive, often late or unexpectedly","ex":"Only six people {turned up} to the meeting.","ex2":"Hundreds of fans {turned up} at the airport to see the band.","alt":["over","into","across"]},
      {"term":"turn back","key":"back","m":"return the way you came","ex":"It started snowing, so the climbers {turned back}.","ex2":"We had to {turn back} because the path was flooded.","alt":["up","over","into"]},
      {"term":"turn out (to be)","key":"out","m":"prove to be, in the end","ex":"The quiz {turned out} to be harder than we thought.","ex2":"The new teacher {turned out} to be really friendly.","alt":["up","over","down"]},
      {"term":"turn down","key":"down","m":"refuse an offer","ex":"She {turned down} the job because the pay was low.","ex2":"He {turned down} the invitation because he was busy.","alt":["up","off","out"]},
      {"term":"be knocked out (of)","key":"out","m":"be eliminated from a competition","ex":"Our team {was knocked out} in the first round.","ex2":"Italy {were knocked out} of the World Cup by a small team.","alt":["off","down","over"]},
      {"term":"carry on","key":"on","m":"continue","ex":"The rain stopped, so we {carried on} playing.","ex2":"Don't stop. {Carry on} reading until the end of the page.","alt":["out","off","over"]},
      {"term":"turn into","key":"into","m":"change and become something different","ex":"The small café {turned into} a famous restaurant.","ex2":"In winter the lake {turns into} an ice rink.","alt":["out","up","over"]},
      {"term":"take over","key":"over","m":"take control of something","ex":"A big company {took over} the local supermarket.","ex2":"When the coach got ill, his assistant {took over}.","alt":["up","off","in"]},
      {"term":"set off","key":"off","m":"start a journey","ex":"We {set off} at 6 a.m. to avoid the traffic.","ex2":"They {set off} for the mountains after breakfast.","alt":["up","down","over"]},
      {"term":"give up","key":"up","m":"stop doing something / stop trying","ex":"He {gave up} sugar for a month.","ex2":"Don't {give up}! You're nearly there.","alt":["off","over","down"]},
      {"term":"put off","key":"off","m":"postpone; do it later","ex":"They {put off} the meeting until Friday.","ex2":"Stop {putting off} your homework!","alt":["up","over","in"]},
      {"term":"run out of","key":"out","m":"have no more of something","ex":"We've {run out of} milk.","ex2":"The car {ran out of} petrol on the motorway.","alt":["off","over","down"]},
      {"term":"look into","key":"into","m":"investigate","ex":"The police are {looking into} the robbery.","ex2":"The school will {look into} the complaint.","alt":["after","up","out"]},
      {"term":"come across","key":"across","m":"find by chance","ex":"I {came across} some old photos in the attic.","ex2":"She {came across} a great café near the station.","alt":["over","up","out"]},
      {"term":"call off","key":"off","m":"cancel","ex":"The concert was {called off} because of the storm.","ex2":"They {called off} the wedding.","alt":["out","up","on"]},
      {"term":"get over","key":"over","m":"recover from something","ex":"It took her weeks to {get over} the flu.","ex2":"He still hasn't {got over} the break-up.","alt":["off","out","up"]}
    ],
    items:[
      {"type":"mc","q":"Guess who ___ up at my door last night? My cousin from Canada!","o":["turned","put","gave","took"],"h":"A phrasal verb meaning 'arrived'.","e":"<b>turn up</b> = arrive, often late or unexpectedly."},
      {"type":"mc","q":"We had to turn ___ halfway because the road was blocked.","o":["back","out","up","down"],"h":"They returned the way they came.","e":"<b>turn back</b> = return the way you came."},
      {"type":"mc","q":"The forecast was wrong: the day turned ___ sunny and warm.","o":["out","up","back","on"],"h":"In the end, it proved to be…","e":"<b>turn out (to be)</b> = prove to be, in the end."},
      {"type":"mc","q":"Don't wait for me. ___ with the game and I'll join you later.","o":["Carry on","Set off","Turn into","Take over"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>carry on</b> = continue."},
      {"type":"mc","q":"If it rains, they'll ___ the match.","o":["call off","come across","get over","turn up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>call off</b> = cancel."},
      {"type":"mc","q":"It took me two weeks to ___ my cold.","o":["get over","give up","look into","set off"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>get over</b> = recover from something."},
      {"type":"mc","q":"I hope more people ___ tonight than last week.","o":["turn up","turn down","take over","put off"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>turn up</b> = arrive, often late or unexpectedly."},
      {"type":"mc","q":"We need to ___ at 5 a.m. tomorrow. The flight is at 7.","o":["set off","give up","look into","get over"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>set off</b> = start a journey."},
      {"type":"mc","q":"My brother is trying to ___ chocolate for a month.","o":["give up","put off","call off","come across"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>give up</b> = stop doing something / stop trying."},
      {"type":"mc","q":"Can we ___ the meeting until next week?","o":["put off","get over","turn into","come across"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>put off</b> = postpone; do it later."},
      {"type":"mc","q":"The manager promised to ___ the problem.","o":["look into","turn down","carry on","set off"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>look into</b> = investigate."},
      {"type":"mc","q":"We're going to ___ milk soon. Can you buy some?","o":["run out of","look into","get over","turn into"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>run out of</b> = have no more of something."},
      {"type":"mc","q":"If you heat ice, it will ___ water.","o":["turn into","turn out","take over","set off"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>turn into</b> = change and become something different."},
      {"type":"mc","q":"Who will ___ the shop when the owner retires?","o":["take over","turn up","set off","come across"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take over</b> = take control of something."},
      {"type":"mc","q":"Why did you ___ the job offer? It sounded great!","o":["turn down","turn up","carry on","set off"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>turn down</b> = refuse an offer."},
      {"type":"mc","q":"If you ___ my glasses while you're tidying, tell me.","o":["come across","look into","take over","turn down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>come across</b> = find by chance."},
      {"type":"mc","q":"The weather was terrible, so the climbers decided to ___.","o":["turn back","turn into","look into","come across"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>turn back</b> = return the way you came."},
      {"type":"mc","q":"The rumour might ___ to be true.","o":["turn out","turn up","take over","set off"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>turn out (to be)</b> = prove to be, in the end."},
      {"type":"mc","q":"If they lose this game, they'll be ___ of the tournament.","o":["knocked out","turned down","set off","given up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>be knocked out (of)</b> = be eliminated from a competition."}
    ]
  },
  colloc: {
    entries:[
      {"term":"have a go (at)","key":"have","m":"try something","ex":"I'd never skied before, but I decided to {have a go}.","ex2":"Can I {have a go} on your skateboard?","alt":["make","do","take"]},
      {"term":"give something a go","key":"give","m":"try something","ex":"The app is free, so why not {give it a go}?","ex2":"I'd never cooked fish before, but I decided to {give it a go}.","alt":["make","do","put"]},
      {"term":"be in place","key":"in","m":"be ready and organised","ex":"All the security measures {are in place} for the match.","ex2":"New rules {are in place} to protect the beach.","alt":["at","on","by"]},
      {"term":"the appeal of","key":"appeal","m":"what makes something attractive","ex":"I don't understand {the appeal of} horror films.","ex2":"The main {appeal of} the job is the flexible hours.","alt":["attract","attractive","appealing"]},
      {"term":"make a decision","key":"make","m":"decide","ex":"We need to {make a decision} by Monday.","ex2":"It was hard to {make a decision} about which university to choose.","alt":["do","have","put"]},
      {"term":"take part in","key":"part","m":"participate","ex":"Over 300 runners {took part in} the race.","ex2":"Everyone has to {take part in} the debate.","alt":["place","piece","side"]},
      {"term":"pay attention (to)","key":"attention","m":"listen or watch carefully","ex":"Please {pay attention} – this is important.","ex2":"He never {pays attention to} the instructions.","alt":["care","interest","notice"]},
      {"term":"make progress","key":"progress","m":"get better, advance","ex":"You're {making great progress} with your English.","ex2":"The team {made good progress} this season.","alt":["advance","growth","development"]},
      {"term":"do research","key":"research","m":"study something to find information","ex":"Scientists are {doing research} on sleep.","ex2":"I {did some research} before buying a laptop.","alt":["search","investigate","experiment"]},
      {"term":"take place","key":"place","m":"happen (an organised event)","ex":"The festival {takes place} every August.","ex2":"The final will {take place} in Madrid.","alt":["part","stage","event"]},
      {"term":"set a record","key":"record","m":"achieve the best result ever","ex":"She {set a new world record} in the 400 m.","ex2":"The film {set a record} for ticket sales.","alt":["score","prize","goal"]},
      {"term":"take advantage of","key":"advantage","m":"use an opportunity","ex":"{Take advantage of} the sunny weather and go out!","ex2":"Students can {take advantage of} free museum entry.","alt":["benefit","profit","use"]},
      {"term":"heavy traffic","key":"heavy","m":"a lot of cars on the road","ex":"We were late because of {heavy traffic}.","ex2":"There's always {heavy traffic} on Friday afternoons.","alt":["strong","big","hard"]},
      {"term":"catch a cold","key":"cold","m":"become ill with a cold","ex":"Wear a coat or you'll {catch a cold}.","ex2":"I {caught a cold} on holiday.","alt":["ill","sick","temperature"]}
    ],
    items:[
      {"type":"mc","q":"Cheap flights have increased the ___ of short city breaks.","o":["appeal","delight","bonus","profit"],"h":"What makes them attractive to people.","e":"<b>the appeal of</b> = what makes something attractive."},
      {"type":"mc","q":"I've never tried surfing, but I'd love to ___ it a go.","o":["give","make","do","take"],"h":"___ it a go = try it.","e":"<b>give something a go</b> = try something."},
      {"type":"mc","q":"Why don't you have a ___ at the crossword? It's fun.","o":["go","play","test","game"],"h":"have a ___ = try.","e":"<b>have a go (at)</b> = try something."},
      {"type":"mc","q":"You should ___ at the guitar. It's easier than it looks.","o":["have a go","make progress","take part","do research"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>have a go (at)</b> = try something."},
      {"type":"mc","q":"The new app is free, so why not ___?","o":["give it a go","make a decision","pay attention","catch a cold"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>give something a go</b> = try something."},
      {"type":"mc","q":"All the safety measures ___ before the concert starts.","o":["are in place","take part","make progress","set a record"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>be in place</b> = be ready and organised."},
      {"type":"mc","q":"For many tourists, ___ Rome is its history.","o":["the appeal of","the progress of","the research of","the place of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>the appeal of</b> = what makes something attractive."},
      {"type":"mc","q":"We have to ___ before Friday: Paris or Rome?","o":["make a decision","catch a cold","do research","take place"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>make a decision</b> = decide."},
      {"type":"mc","q":"Twenty schools will ___ in the competition.","o":["take part","take place","make progress","pay attention"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take part in</b> = participate."},
      {"type":"mc","q":"Please ___ to the safety instructions.","o":["pay attention","take advantage","make a decision","do research"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>pay attention (to)</b> = listen or watch carefully."},
      {"type":"mc","q":"Your writing is much better. You're really ___!","o":["making progress","taking place","catching a cold","taking part"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>make progress</b> = get better, advance."},
      {"type":"mc","q":"Before writing the essay, you need to ___ on the topic.","o":["do research","take place","catch a cold","set a record"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>do research</b> = study something to find information."},
      {"type":"mc","q":"The wedding will ___ in a small village.","o":["take place","take part","make progress","do research"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take place</b> = happen (an organised event)."},
      {"type":"mc","q":"The swimmer hopes to ___ at the Olympics.","o":["set a record","take place","catch a cold","pay attention"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>set a record</b> = achieve the best result ever."},
      {"type":"mc","q":"You should ___ the free classes while they're available.","o":["take advantage of","pay attention","make progress","catch a cold"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take advantage of</b> = use an opportunity."},
      {"type":"mc","q":"It took us two hours because of the ___ on the motorway.","o":["heavy traffic","strong traffic","big traffic","hard traffic"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>heavy traffic</b> = a lot of cars on the road."},
      {"type":"mc","q":"Take a coat or you'll ___.","o":["catch a cold","take place","set a record","make progress"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>catch a cold</b> = become ill with a cold."}
    ]
  },
  fixed: {
    entries:[
      {"term":"at a speed of","key":"at","m":"travelling this fast","ex":"The train travels {at a speed of} 300 km/h.","ex2":"The storm was moving {at a speed of} 60 km/h.","alt":["in","on","by"]},
      {"term":"serve as","key":"as","m":"be used for a different purpose","ex":"The old church now {serves as} a library.","ex2":"During the festival, the car park {serves as} a campsite.","alt":["like","for","to"]},
      {"term":"at a rate of","key":"at","m":"how fast something changes","ex":"Prices are rising {at a rate of} 3% a year.","ex2":"The ice is melting {at a rate of} 10 cm a day.","alt":["in","on","by"]},
      {"term":"at a temperature of","key":"at","m":"how hot or cold","ex":"Water boils {at a temperature of} 100°C.","ex2":"Keep the medicine {at a temperature of} under 25°C.","alt":["in","on","by"]},
      {"term":"act as","key":"as","m":"do a job or role for a short time","ex":"Her brother {acted as} translator at the meeting.","ex2":"During the trip, Laura {acted as} our guide.","alt":["like","for","of"]},
      {"term":"be responsible for","key":"for","m":"be in charge of / be the cause of","ex":"Who {is responsible for} the website?","ex2":"The storm {was responsible for} the damage.","alt":["of","with","on"]},
      {"term":"depend on","key":"on","m":"be decided by","ex":"It {depends on} the weather.","ex2":"Our plans {depend on} the price of the tickets.","alt":["of","from","in"]},
      {"term":"consist of","key":"of","m":"be made of","ex":"The team {consists of} eleven players.","ex2":"Breakfast {consisted of} bread and fruit.","alt":["on","by","with"]},
      {"term":"be keen on","key":"on","m":"like, be interested in","ex":"I'm not very {keen on} horror films.","ex2":"She's really {keen on} photography.","alt":["in","of","at"]},
      {"term":"be proud of","key":"of","m":"feel pleased about","ex":"Her parents are very {proud of} her.","ex2":"You should be {proud of} your work.","alt":["on","with","at"]},
      {"term":"be aware of","key":"of","m":"know about","ex":"Are you {aware of} the new rules?","ex2":"He wasn't {aware of} the problem.","alt":["on","with","for"]},
      {"term":"succeed in","key":"in","m":"manage to do","ex":"She {succeeded in} passing the exam.","ex2":"They finally {succeeded in} finding the cat.","alt":["on","at","to"]},
      {"term":"insist on","key":"on","m":"say firmly that you will do something","ex":"He {insisted on} paying for dinner.","ex2":"My mum {insists on} a family lunch every Sunday.","alt":["in","to","for"]},
      {"term":"in charge of","key":"charge","m":"the person who leads or controls something","ex":"Who's {in charge of} the music for the party?","ex2":"She's {in charge of} a team of ten people.","alt":["head","lead","power"]},
      {"term":"by mistake","key":"by","m":"without wanting to","ex":"I took your umbrella {by mistake}.","ex2":"He sent the email to the whole class {by mistake}.","alt":["in","with","for"]},
      {"term":"on purpose","key":"on","m":"because you wanted to","ex":"She broke the vase {on purpose}.","ex2":"I didn't do it {on purpose}, I promise!","alt":["by","in","at"]},
      {"term":"in advance","key":"in","m":"before the time","ex":"Book your tickets {in advance}.","ex2":"You must pay two weeks {in advance}.","alt":["at","on","by"]},
      {"term":"at least","key":"least","m":"not less than","ex":"It takes {at least} an hour to get there.","ex2":"You should sleep {at least} eight hours.","alt":["less","little","last"]}
    ],
    items:[
      {"type":"mc","q":"I'm not very keen ___ horror films.","o":["on","in","of","with"],"h":"keen + ?","e":"<b>be keen on</b> = like, be interested in."},
      {"type":"mc","q":"Her parents are really proud ___ her.","o":["of","for","about","on"],"h":"proud + ?","e":"<b>be proud of</b> = feel pleased about."},
      {"type":"mc","q":"My new phone is very similar ___ my old one.","o":["to","with","as","of"],"h":"similar + ?","e":"<b>similar to</b> = almost the same as. (But: <i>the same as</i>.)"},
      {"type":"mc","q":"He apologised ___ being late.","o":["for","of","about","to"],"h":"apologise ___ something.","e":"<b>apologise for</b> = say sorry for something."},
      {"type":"mc","q":"The plane was flying ___ a height of 10,000 metres.","o":["at","in","on","by"],"h":"Same preposition as 'speed' and 'rate'.","e":"<b>at a height of</b> = how high something is."},
      {"type":"mc","q":"Were you aware ___ the changes to the timetable?","o":["of","about","on","with"],"h":"aware + ?","e":"<b>be aware of</b> = know about."},
      {"type":"mc","q":"The old factory now functions ___ an art gallery.","o":["as","like","for","to"],"h":"A role or use, not a comparison.","e":"<b>function as</b> = be used as."},
      {"type":"mc","q":"She insisted ___ paying for dinner.","o":["on","in","to","for"],"h":"insist + ? + -ing","e":"<b>insist on</b> = say firmly that you will do something."},
      {"type":"mc","q":"Prices have risen ___ a rate of 4% this year.","o":["at","by","with","on"],"h":"rate = same family as speed.","e":"<b>at a rate of</b> = how fast something changes."},
      {"type":"mc","q":"The success of the event will depend largely ___ the weather.","o":["on","of","from","at"],"h":"An adverb in the middle doesn't change the preposition.","e":"<b>depend on</b> = be decided by."},
      {"type":"mc","q":"My brother works ___ a nurse at the local hospital.","o":["as","like","for","of"],"h":"His job or role.","e":"<b>work as</b> = have this job."},
      {"type":"mc","q":"Who is responsible ___ booking the hotel?","o":["for","of","to","with"],"h":"responsible + ?","e":"<b>be responsible for</b> = be in charge of / be the cause of."},
      {"type":"mc","q":"The meal consisted ___ three courses.","o":["of","in","on","by"],"h":"consist + ?","e":"<b>consist of</b> = be made of."},
      {"type":"mc","q":"Store the cheese ___ a temperature below 5°C.","o":["at","in","on","by"],"h":"temperature = speed = rate.","e":"<b>at a temperature of</b> = how hot or cold."},
      {"type":"mc","q":"Whether we go camping depends ___ how much money we save.","o":["on","of","from","in"],"h":"depend + ?","e":"<b>depend on</b> = be decided by."},
      {"type":"mc","q":"She finally succeeded ___ getting a place at university.","o":["in","on","at","to"],"h":"succeed + ? + -ing","e":"<b>succeed in</b> = manage to do."},
      {"type":"mc","q":"This small room acts ___ both an office and a guest bedroom.","o":["as","like","for","of"],"h":"A function or role.","e":"<b>act as</b> = do a job or role for a short time."},
      {"type":"mc","q":"The town is best known ___ its colourful festival.","o":["for","as","of","with"],"h":"known + ? + the reason it is famous.","e":"<b>be known for</b> = be famous because of something."},
      {"type":"mc","q":"Most cyclists were riding ___ an average speed of 40 km/h.","o":["at","in","on","by"],"h":"The preposition that goes with speed and rate.","e":"<b>at a speed of</b> = travelling this fast."},
      {"type":"mc","q":"Water freezes ___ a temperature of 0°C.","o":["at","in","on","by"],"h":"Same preposition as with speed.","e":"<b>at a temperature of</b> = how hot or cold."},
      {"type":"mc","q":"In July, the school gym serves ___ a summer camp.","o":["as","like","for","to"],"h":"It has this function or role.","e":"<b>serve as</b> = be used for a different purpose."},
      {"type":"mc","q":"The car was travelling ___ 140 km/h.","o":["at a speed of","in charge of","in advance","on purpose"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at a speed of</b> = travelling this fast."},
      {"type":"mc","q":"This old school now ___ a museum.","o":["serves as","depends on","insists on","succeeds in"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>serve as</b> = be used for a different purpose."},
      {"type":"mc","q":"The number of cyclists is growing ___ 5% a year.","o":["at a rate of","at a temperature of","in advance","on purpose"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at a rate of</b> = how fast something changes."},
      {"type":"mc","q":"Chocolate melts ___ about 35°C.","o":["at a temperature of","at a rate of","at a speed of","in charge of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at a temperature of</b> = how hot or cold."},
      {"type":"mc","q":"When the teacher was ill, Marta ___ class leader.","o":["acted as","depended on","insisted on","consisted of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>act as</b> = do a job or role for a short time."},
      {"type":"mc","q":"Who ___ cleaning the kitchen this week?","o":["is responsible for","depends on","consists of","succeeds in"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>be responsible for</b> = be in charge of / be the cause of."},
      {"type":"mc","q":"Whether we go to the beach ___ the weather.","o":["depends on","consists of","insists on","succeeds in"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>depend on</b> = be decided by."},
      {"type":"mc","q":"The exam ___ three parts.","o":["consists of","serves as","insists on","acts as"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>consist of</b> = be made of."},
      {"type":"mc","q":"My dad isn't very ___ football.","o":["keen on","in charge of","at least","in advance"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>be keen on</b> = like, be interested in."},
      {"type":"mc","q":"You should be ___ yourself. You worked so hard!","o":["proud of","in charge of","by mistake","in advance"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>be proud of</b> = feel pleased about."},
      {"type":"mc","q":"Are you ___ the risks of this sport?","o":["aware of","in charge of","by mistake","at least"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>be aware of</b> = know about."},
      {"type":"mc","q":"After three attempts, she ___ passing her driving test.","o":["succeeded in","consisted of","depended on","served as"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>succeed in</b> = manage to do."},
      {"type":"mc","q":"My grandmother always ___ cooking for everyone.","o":["insists on","consists of","depends on","serves as"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>insist on</b> = say firmly that you will do something."},
      {"type":"mc","q":"Who's ___ the sports club?","o":["in charge of","by mistake","on purpose","in advance"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in charge of</b> = the person who leads or controls something."},
      {"type":"mc","q":"Sorry, I deleted your photo ___.","o":["by mistake","in advance","in charge of","at least"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>by mistake</b> = without wanting to."},
      {"type":"mc","q":"He didn't trip. He fell ___ to make us laugh.","o":["on purpose","by mistake","in advance","at least"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>on purpose</b> = because you wanted to."},
      {"type":"mc","q":"Tickets sell out fast, so buy them ___.","o":["in advance","on purpose","by mistake","at least"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in advance</b> = before the time."},
      {"type":"mc","q":"You need to practise for ___ 20 minutes a day.","o":["at least","in advance","on purpose","by mistake"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at least</b> = not less than."}
    ]
  },
  tests: [
    { title:"A trip that went wrong",
      body:"Last summer my friends and I [1] at 6 a.m. for a road trip to the coast. After an hour, we got stuck in [2] and didn't move for ages. Then, in the middle of nowhere, we [3] petrol! A farmer stopped to help us, and he [4] to be really kind. In the end we had to [5] our visit to the beach until the next day. Still, I'm really [6] my friends for staying so calm.",
      gaps:[
        {"k":"phrasal","t":"set off","o":["set off","gave up","took over","came across"]},
        {"k":"colloc","t":"heavy traffic","o":["heavy traffic","the appeal","a decision","a record"]},
        {"k":"phrasal","t":"run out of","o":["ran out of","turned into","called off","looked into"]},
        {"k":"phrasal","t":"turn out (to be)","o":["turned out","turned up","turned down","turned back"]},
        {"k":"phrasal","t":"put off","o":["put off","got over","looked into","turned into"]},
        {"k":"fixed","t":"be proud of","o":["proud of","keen on","in charge of","aware of"]}
      ]},
    { title:"Sports day",
      body:"Every year, our school sports day [1] in June. This year, over 200 students [2] in the races. A girl from my class [3] in the 100 metres: she ran [4] almost 30 km/h! Our football team, however, was [5] in the first round. Next year I'd like to [6] at the long jump.",
      gaps:[
        {"k":"colloc","t":"take place","o":["takes place","takes part","makes progress","catches a cold"]},
        {"k":"colloc","t":"take part in","o":["took part","took place","paid attention","made a decision"]},
        {"k":"colloc","t":"set a record","o":["set a new record","did research","caught a cold","paid attention"]},
        {"k":"fixed","t":"at a speed of","o":["at a speed of","at a temperature of","in charge of","by mistake"]},
        {"k":"phrasal","t":"be knocked out (of)","o":["knocked out","turned out","called off","given up"]},
        {"k":"colloc","t":"have a go (at)","o":["have a go","take place","set off","look into"]}
      ]},
    { title:"My favourite café",
      body:"I'm not very [1] working at home, so I often go to a café near my flat. For me, [2] working there is the coffee and the noise around me. In the afternoons, the café also [3] a small library, so it's quiet. You have to book a table [4] because it gets busy. Last week I took someone else's laptop [5]. Luckily, the woman who is [6] the café helped me find mine.",
      gaps:[
        {"k":"fixed","t":"be keen on","o":["keen on","in charge of","at least","on purpose"]},
        {"k":"colloc","t":"the appeal of","o":["the appeal of","heavy traffic","a cold","progress"]},
        {"k":"fixed","t":"serve as","o":["serves as","depends on","insists on","succeeds in"]},
        {"k":"fixed","t":"in advance","o":["in advance","by mistake","at least","on purpose"]},
        {"k":"fixed","t":"by mistake","o":["by mistake","in advance","at least","at a speed"]},
        {"k":"fixed","t":"in charge of","o":["in charge of","by mistake","at least","in advance"]}
      ]}
  ]
};

const CLASS_2026_12_16 = {
  date: "2026-12-16",
  grammar: [
    { id:"beingpp", title:"Passive with -ing: being done",
      explain:`
<section><h3>What is it?</h3>
<p>The passive after a word that needs -ing.</p>
<p><b>being</b> + past participle.</p>
<p class="exs">I hate <b>being told</b> what to do.</p>
<p class="exs">She enjoys <b>being photographed</b>.</p></section>
<section><h3>After see, watch, hear, witness</h3>
<p>Someone sees something happen to someone else.</p>
<p class="exs">We watched the old bridge <b>being knocked</b> down.</p>
<p class="exs">I heard my name <b>being called</b>.</p></section>
<section><h3>After prepositions</h3>
<p class="exs">He left without <b>being seen</b>.</p>
<p class="exs">She's afraid of <b>being forgotten</b>.</p>
<p class="exs">After <b>being checked</b>, the bags went on the plane.</p></section>
<section><h3>Active or passive?</h3>
<dl class="pairs">
<dt>active</dt><dd>the person does it<i>I like <b>helping</b> people.</i></dd>
<dt>passive</dt><dd>it happens to the person<i>I like <b>being helped</b>.</i></dd>
</dl></section>
<section><h3>to be done</h3>
<p>Verbs that take <b>to</b> use <b>to be</b> + past participle.</p>
<p class="exs">Everyone wants <b>to be listened</b> to.</p>
<p class="exs">The results are expected <b>to be published</b> soon.</p></section>
<section><h3>Watch out</h3>
<p class="exs no">I don't like be interrupted. ✗</p>
<p class="exs">I don't like <b>being interrupted</b>. ✓</p></section>`,
      items:[
        {"type":"mc","q":"I really don't like ___ what to wear.","o":["being told","telling","be told","told"],"h":"Someone tells me. After 'like' + -ing.","e":"<b>being told</b> = passive -ing."},
        {"type":"mc","q":"Crowds gathered to watch the statue ___ into place.","o":["being lifted","lifting","be lifted","to lift"],"h":"The statue doesn't lift itself.","e":"watch something <b>being lifted</b>."},
        {"type":"mc","q":"The thief got into the house without ___.","o":["being seen","seeing","be seen","seen"],"h":"Nobody saw him. After a preposition.","e":"without <b>being seen</b>."},
        {"type":"mc","q":"Most children hate ___ in front of their friends.","o":["being corrected","correcting","to correct","corrected"],"h":"Someone corrects the children.","e":"hate <b>being corrected</b>."},
        {"type":"mc","q":"I could hear my name ___ over the loudspeaker.","o":["being announced","announcing","announce","to announce"],"h":"Someone was announcing my name.","e":"hear something <b>being announced</b>."},
        {"type":"mc","q":"After ___ for two hours, the patient was allowed to go home.","o":["being examined","examining","be examined","examined"],"h":"The doctors examined the patient.","e":"after <b>being examined</b>."},
        {"type":"mc","q":"She's worried about ___ from the team.","o":["being dropped","dropping","be dropped","to be drop"],"h":"The coach might drop her.","e":"worried about <b>being dropped</b>."},
        {"type":"mc","q":"The new rules are expected ___ next month.","o":["to be introduced","being introduced","to introduce","be introduced"],"h":"expect + to. The rules don't introduce themselves.","e":"expected <b>to be introduced</b>."},
        {"type":"mc","q":"Thousands of people witnessed the ship ___ out of the harbour.","o":["being towed","towing","to tow","tow"],"h":"Another boat pulls the ship.","e":"witness something <b>being towed</b>."},
        {"type":"mc","q":"Nobody enjoys ___ for hours on the phone.","o":["being kept waiting","keeping waiting","be kept waiting","to keep waiting"],"h":"The company keeps you waiting.","e":"enjoy <b>being kept</b> waiting."},
        {"type":"mc","q":"He avoided ___ by wearing a hat and dark glasses.","o":["being recognised","recognising","to be recognised","recognised"],"h":"avoid + -ing. People might recognise him.","e":"avoid <b>being recognised</b>."},
        {"type":"mc","q":"I love ___ breakfast in bed on my birthday.","o":["being brought","bringing","be brought","to bring"],"h":"Someone brings it to me.","e":"love <b>being brought</b> breakfast."},
        {"type":"mc","q":"Everyone wants ___ seriously.","o":["to be taken","being taken","to take","taken"],"h":"want + to. Other people take you seriously.","e":"want <b>to be taken</b> seriously."},
        {"type":"mc","q":"We stood and watched the trees ___ down.","o":["being cut","cutting","be cut","to be cut"],"h":"Workers were cutting them.","e":"watch the trees <b>being cut</b> down."},
        {"type":"mc","q":"There's a risk of the match ___ because of the snow.","o":["being cancelled","cancelling","be cancelled","to cancel"],"h":"After 'of'. The organisers might cancel it.","e":"risk of <b>being cancelled</b>."},
        {"type":"mc","q":"She remembers ___ to the zoo by her grandfather.","o":["being taken","taking","to be taking","took"],"h":"Her grandfather took her.","e":"remember <b>being taken</b>."}
      ]},
    { id:"deppreps", title:"Words + prepositions",
      explain:`
<section><h3>Why it matters</h3>
<p>Many verbs, nouns and adjectives always take the same preposition.</p>
<p>Learn them together, as one block.</p></section>
<section><h3>Verb + preposition</h3>
<dl class="pairs">
<dt>to</dt><dd>refer to, contribute to, belong to, react to, lead to</dd>
<dt>on</dt><dd>depend on, rely on, focus on, insist on</dd>
<dt>in</dt><dd>result in, specialise in, succeed in, invest in</dd>
<dt>from</dt><dd>suffer from, recover from, benefit from, differ from</dd>
<dt>of</dt><dd>consist of, approve of, dispose of</dd>
</dl>
<p class="exs">This word <b>refers to</b> a type of bird.</p></section>
<section><h3>Noun + preposition</h3>
<dl class="pairs">
<dt>in</dt><dd>a rise in, a fall in, a decline in, an increase in</dd>
<dt>to</dt><dd>a threat to, a solution to, a reaction to, a testament to</dd>
<dt>of</dt><dd>evidence of, a lack of, the cause of</dd>
<dt>for</dt><dd>demand for, a reason for, a need for</dd>
</dl>
<p class="exs">There has been <b>a rise in</b> prices.</p></section>
<section><h3>Adjective + preposition</h3>
<p class="exs">responsible <b>for</b> · aware <b>of</b> · similar <b>to</b> · famous <b>for</b> · capable <b>of</b> · keen <b>on</b></p></section>
<section><h3>Then -ing</h3>
<p>After the preposition, a verb takes -ing.</p>
<p class="exs">She succeeded <b>in getting</b> the job.</p></section>`,
      items:[
        {"type":"mc","q":"The word 'flora' refers ___ the plants of a particular area.","o":["to","at","for","about"],"h":"refer + ?","e":"refer <b>to</b>."},
        {"type":"mc","q":"Tourism contributes ___ the local economy in many ways.","o":["to","for","with","at"],"h":"contribute + ?","e":"contribute <b>to</b>."},
        {"type":"mc","q":"Plastic in the ocean is a serious threat ___ sea turtles.","o":["to","for","of","against"],"h":"a threat + ?","e":"a threat <b>to</b>."},
        {"type":"mc","q":"There has been a sharp decline ___ the number of bees.","o":["in","of","at","on"],"h":"a decline + ? (the thing that goes down)","e":"a decline <b>in</b>."},
        {"type":"mc","q":"The final result will depend ___ the weather.","o":["on","of","from","to"],"h":"depend + ?","e":"depend <b>on</b>."},
        {"type":"mc","q":"The old bridge was a testament ___ the skill of its builders.","o":["to","of","for","about"],"h":"a testament + ?","e":"a testament <b>to</b> = clear proof of something good."},
        {"type":"mc","q":"Scientists have found no evidence ___ life on Mars.","o":["of","for","to","about"],"h":"evidence + ?","e":"evidence <b>of</b>."},
        {"type":"mc","q":"Heavy rain resulted ___ flooding across the region.","o":["in","to","from","on"],"h":"result + ? (the effect comes after)","e":"result <b>in</b> + effect."},
        {"type":"mc","q":"Many older people suffer ___ back pain.","o":["from","of","with","by"],"h":"suffer + ?","e":"suffer <b>from</b>."},
        {"type":"mc","q":"The team consists ___ eleven players and a coach.","o":["of","in","from","with"],"h":"consist + ?","e":"consist <b>of</b>."},
        {"type":"mc","q":"Who is responsible ___ looking after the animals?","o":["for","of","to","with"],"h":"responsible + ?","e":"responsible <b>for</b>."},
        {"type":"mc","q":"There's a growing demand ___ electric cars.","o":["for","of","to","on"],"h":"demand + ?","e":"demand <b>for</b>."},
        {"type":"mc","q":"Most people aren't aware ___ how much water they use.","o":["of","about","for","with"],"h":"aware + ?","e":"aware <b>of</b>."},
        {"type":"mc","q":"She finally succeeded ___ getting a place at university.","o":["in","on","at","to"],"h":"succeed + ?","e":"succeed <b>in</b> + -ing."},
        {"type":"mc","q":"Everyone benefits ___ a good night's sleep.","o":["from","of","with","for"],"h":"benefit + ?","e":"benefit <b>from</b>."},
        {"type":"mc","q":"Nobody has found a solution ___ the traffic problem yet.","o":["to","for","of","at"],"h":"a solution + ?","e":"a solution <b>to</b>."}
      ]},
    CLASS_2026_11_25.grammar.find(g=>g.id==="rel"),
    { id:"link3", title:"Linkers: as such, therefore, even so",
      explain:`
<section><h3>Where they go</h3>
<p>These linkers usually start a new sentence and refer back to the one before.</p>
<p>Most take a comma after them.</p>
<p class="exs">The museum is free. <b>As such</b>, it's always busy.</p></section>
<section><h3>Result</h3>
<dl class="pairs">
<dt>as such</dt><dd>because of what it is<i>He's the captain. <b>As such</b>, he speaks for the team.</i></dd>
<dt>therefore / thus</dt><dd>so (formal)<i>It was late. <b>Therefore</b>, we left.</i></dd>
<dt>as a result / consequently</dt><dd>because of that<i>It rained. <b>As a result</b>, the match was off.</i></dd>
<dt>hence</dt><dd>that's why (+ noun or clause)<i>It's cheap, <b>hence</b> its popularity.</i></dd>
</dl></section>
<section><h3>Contrast</h3>
<dl class="pairs">
<dt>even so</dt><dd>but still<i>The hotel was old. <b>Even so</b>, we loved it.</i></dd>
<dt>nevertheless / however</dt><dd>but<i>It's hard. <b>Nevertheless</b>, it's worth it.</i></dd>
<dt>that said</dt><dd>but, after saying that<i>It's expensive. <b>That said</b>, it's very good.</i></dd>
</dl></section>
<section><h3>Adding</h3>
<dl class="pairs">
<dt>moreover / furthermore</dt><dd>and also (formal)</dd>
<dt>in doing so</dt><dd>by doing that<i>She helped others and, <b>in doing so</b>, helped herself.</i></dd>
</dl></section>
<section><h3>Watch out</h3>
<p><b>as such</b> needs a noun before it to refer to (a role, a type of thing).</p>
<p class="exs no">As such the weather was bad, we stayed in. ✗</p></section>`,
      items:[
        {"type":"mc","q":"She's the head of the school. ___, she has to attend every meeting.","o":["As such","Even so","That said","Whereas"],"h":"Because of her role.","e":"<b>As such</b> = because of what she is."},
        {"type":"mc","q":"The flight was delayed for six hours. ___, we still made it to the wedding.","o":["Even so","Therefore","As such","Hence"],"h":"Something surprising happens anyway.","e":"<b>Even so</b> = but still."},
        {"type":"mc","q":"The bridge is unsafe. ___, it will be closed until further notice.","o":["Therefore","Nevertheless","Even so","Although"],"h":"A result.","e":"<b>Therefore</b> = so."},
        {"type":"mc","q":"The restaurant is quite expensive. ___, the food is excellent.","o":["That said","As such","Therefore","Hence"],"h":"A contrast that adds balance.","e":"<b>That said</b> = but, after saying that."},
        {"type":"mc","q":"The village has no shops, ___ the need for a weekly market.","o":["hence","even so","nevertheless","however"],"h":"That's why there is a need. Followed by a noun.","e":"<b>hence</b> + noun = that's why."},
        {"type":"mc","q":"He volunteered at the shelter and, ___, found the career he loves.","o":["in doing so","even so","that said","as such"],"h":"By doing that.","e":"<b>in doing so</b> = by doing that."},
        {"type":"mc","q":"The report was badly written. ___, it contained several factual mistakes.","o":["Moreover","Even so","Hence","Therefore"],"h":"Adding another bad point.","e":"<b>Moreover</b> = and also."},
        {"type":"mc","q":"The castle is a protected monument. ___, it cannot be changed without permission.","o":["As such","Even so","That said","Whereas"],"h":"Because of what it is.","e":"<b>As such</b> = because it is a protected monument."},
        {"type":"mc","q":"The training was really hard. ___, nobody gave up.","o":["Nevertheless","Therefore","Thus","Consequently"],"h":"A contrast.","e":"<b>Nevertheless</b> = but."},
        {"type":"mc","q":"Fewer people are buying CDs. ___, many music shops have closed.","o":["As a result","Even so","That said","However"],"h":"A result.","e":"<b>As a result</b> = because of that."},
        {"type":"mc","q":"The roads were icy, ___ the number of accidents.","o":["hence","therefore","as such","even so"],"h":"+ noun after a comma.","e":"<b>hence</b> + noun."},
        {"type":"mc","q":"She didn't study much. ___, she got the highest mark in the class.","o":["Even so","As such","Thus","Hence"],"h":"Surprising result.","e":"<b>Even so</b> = but still."},
        {"type":"mc","q":"The festival is run by volunteers. ___, it relies on donations.","o":["As such","Even so","That said","Although"],"h":"Because of what the festival is.","e":"<b>As such</b> = because of that."},
        {"type":"mc","q":"Prices have gone up. ___, fewer tourists are visiting the island.","o":["Consequently","Nevertheless","Even so","That said"],"h":"A result.","e":"<b>Consequently</b> = as a result."},
        {"type":"mc","q":"The plan is simple. ___, it may take years to complete.","o":["That said","Therefore","As such","Hence"],"h":"A contrast with the first sentence.","e":"<b>That said</b> = but."},
        {"type":"mc","q":"The water was polluted and ___ unsafe to drink.","o":["thus","even so","that said","nevertheless"],"h":"And so (formal), inside a sentence.","e":"<b>thus</b> = so."}
      ]},
    { id:"howq", title:"How much, how many, how + adjective",
      explain:`
<section><h3>how + a word</h3>
<dl class="pairs">
<dt>how much</dt><dd>+ uncountable / quantity<i><b>how much</b> money · <b>how much</b> they enjoy it</i></dd>
<dt>how many</dt><dd>+ plural<i><b>how many</b> people</i></dd>
<dt>how + adjective</dt><dd><i><b>how long</b> · <b>how far</b> · <b>how important</b></i></dd>
<dt>how + adverb</dt><dd><i><b>how often</b> · <b>how quickly</b></i></dd>
</dl></section>
<section><h3>Inside a sentence</h3>
<p>Normal order: subject + verb. No do / does / did.</p>
<p class="exs">How much <b>does it cost</b>? → I don't know how much <b>it costs</b>.</p></section>
<section><h3>As the subject</h3>
<p>The whole how-part can be the subject. The verb is singular.</p>
<p class="exs"><b>How long it will take</b> is not clear.</p>
<p class="exs">Just <b>how much</b> they learnt <b>is</b> another question.</p></section>
<section><h3>just, exactly</h3>
<p><b>just how</b> / <b>exactly how</b> = to stress how big or important.</p>
<p class="exs">Nobody realised <b>just how</b> dangerous the road was.</p></section>
<section><h3>Watch out</h3>
<p class="exs no">I don't know how much does it cost. ✗</p>
<p class="exs no">Just what much they paid is a secret. ✗</p></section>`,
      items:[
        {"type":"mc","q":"Nobody knows ___ the repairs will cost.","o":["how much","how many","what much","how"],"h":"Cost: a quantity of money.","e":"<b>how much</b> it will cost."},
        {"type":"mc","q":"I didn't realise just ___ tired I was until I sat down.","o":["how","what","so","such"],"h":"+ adjective (tired).","e":"just <b>how</b> + adjective."},
        {"type":"mc","q":"Can you tell me how long ___?","o":["the journey takes","does the journey take","takes the journey","the journey does take"],"h":"Inside a sentence: subject + verb.","e":"how long <b>the journey takes</b>."},
        {"type":"mc","q":"___ people will come to the party is still a mystery.","o":["How many","How much","What many","How"],"h":"People: plural.","e":"<b>How many</b> + plural."},
        {"type":"mc","q":"How often we should water the plants ___ on the season.","o":["depends","depend","does depend","are depending"],"h":"The how-part is the subject: singular verb.","e":"How often… <b>depends</b>."},
        {"type":"mc","q":"The film shows ___ difficult life was for miners.","o":["how","what","which","so"],"h":"+ adjective (difficult).","e":"<b>how</b> difficult."},
        {"type":"mc","q":"Exactly ___ the money was spent has never been explained.","o":["how","what","which","whose"],"h":"The way it was spent.","e":"<b>how</b> = the way."},
        {"type":"mc","q":"I wonder how far ___ from here to the coast.","o":["it is","is it","it does","does it"],"h":"Subject + verb.","e":"how far <b>it is</b>."},
        {"type":"mc","q":"She asked me ___ time I spend on my phone.","o":["how much","how many","how long","how often"],"h":"Time here is uncountable.","e":"<b>how much</b> time."},
        {"type":"mc","q":"Just how much the visitors enjoyed the show ___ hard to say.","o":["is","are","were","do"],"h":"The how-part is one idea: singular.","e":"Just how much… <b>is</b> hard to say."},
        {"type":"mc","q":"Scientists want to find out how quickly the ice ___.","o":["is melting","is it melting","does melt","melting"],"h":"Subject + verb.","e":"how quickly the ice <b>is melting</b>."},
        {"type":"mc","q":"We were amazed at ___ the children had learnt in a week.","o":["how much","how many","how","what much"],"h":"An amount of learning (uncountable).","e":"<b>how much</b> they had learnt."},
        {"type":"mc","q":"It's hard to say ___ the new law will change things.","o":["how much","how many","how long","what much"],"h":"To what amount.","e":"<b>how much</b> it will change."},
        {"type":"mc","q":"Do you remember ___ we paid for the tickets?","o":["how much","how many","how long","how often"],"h":"Paid: an amount of money.","e":"<b>how much</b> we paid."},
        {"type":"mc","q":"The guide explained just ___ important the river was for the city.","o":["how","so","what","such"],"h":"+ adjective (important).","e":"just <b>how</b> important."},
        {"type":"mc","q":"___ many species live in the forest is still unknown.","o":["How","What","So","Which"],"h":"___ many + plural.","e":"<b>How</b> many species."}
      ]}
  ],
  phrasal: {
    entries:[
      {"term":"bounce back","key":"back","m":"recover quickly after a bad time","ex":"The town {bounced back} after the floods.","ex2":"Sales {bounced back} in the summer.","alt":["up","off","over"]},
      {"term":"bring back","key":"back","m":"start using something again","ex":"They want to {bring back} the old tram line.","ex2":"The school {brought back} uniforms.","alt":["up","in","about"]},
      {"term":"carry on","key":"on","m":"continue","ex":"If the pain {carries on}, see a doctor.","ex2":"We {carried on} walking in the rain.","alt":["out","off","over"]},
      {"term":"cut out","key":"out","m":"stop eating or doing something","ex":"I've {cut out} sugar completely.","ex2":"Try to {cut out} snacks between meals.","alt":["off","in","away"]},
      {"term":"die down","key":"down","m":"become less strong or loud","ex":"We waited for the wind to {die down}.","ex2":"The noise finally {died down}.","alt":["out","off","away"]},
      {"term":"go off","key":"off","m":"start ringing (an alarm)","ex":"The alarm {went off} at 6 am.","ex2":"A car alarm {went off} in the street.","alt":["out","on","up"]},
      {"term":"keep down","key":"down","m":"stop something from growing or rising","ex":"We need to {keep down} costs.","ex2":"Cats help {keep down} the number of mice.","alt":["off","up","back"]},
      {"term":"look out for","key":"out","m":"watch carefully to see or find something","ex":"{Look out for} rare birds on the walk.","ex2":"Walkers should {look out for} snakes.","alt":["up","after","into"]},
      {"term":"point out","key":"out","m":"tell someone a fact they hadn't noticed","ex":"She {pointed out} a mistake in my essay.","ex2":"Experts {point out} that the data is old.","alt":["up","off","over"]},
      {"term":"put forward","key":"forward","m":"suggest an idea or plan","ex":"He {put forward} a plan to save the park.","ex2":"Several ideas were {put forward}.","alt":["up","off","on"]},
      {"term":"round up","key":"up","m":"bring animals or people together in one place","ex":"The farmer {rounded up} the cows.","ex2":"The dogs help to {round up} the sheep.","alt":["out","off","down"]},
      {"term":"set aside","key":"aside","m":"keep for a special purpose","ex":"The land was {set aside} for wildlife.","ex2":"{Set aside} an hour a day to study.","alt":["away","off","out"]},
      {"term":"spread out","key":"out","m":"move apart to cover a large area","ex":"The volunteers {spread out} across the field.","ex2":"The animals {spread out} to look for food.","alt":["off","over","up"]},
      {"term":"step up","key":"up","m":"increase the amount or speed of something","ex":"Police have {stepped up} checks on the roads.","ex2":"We need to {step up} our efforts.","alt":["in","on","over"]},
      {"term":"take over","key":"over","m":"take control of a place or a role","ex":"Weeds have {taken over} the garden.","ex2":"A new manager {took over} in May.","alt":["out","up","off"]},
      {"term":"wipe out","key":"out","m":"destroy or kill completely","ex":"The disease {wiped out} most of the trees.","ex2":"The storm {wiped out} the village's crops.","alt":["off","away","down"]}
    ],
    items:[
      {"type":"mc","q":"After losing in the first round, the team ___ and won the next three games.","o":["bounced back","died down","wiped out","went off"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>bounce back</b> = recover quickly after a bad time."},
      {"type":"mc","q":"Many people would like the city to ___ the old night buses.","o":["bring back","cut out","spread out","keep down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>bring back</b> = start using something again."},
      {"type":"mc","q":"Don't stop! ___ reading, I'm listening.","o":["Carry on","Point out","Take over","Round up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>carry on</b> = continue."},
      {"type":"mc","q":"My doctor told me to ___ fizzy drinks.","o":["cut out","set aside","look out for","step up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>cut out</b> = stop eating or doing something."},
      {"type":"mc","q":"The fans were shouting, but the noise ___ when the players came back.","o":["died down","bounced back","took over","put forward"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>die down</b> = become less strong or loud."},
      {"type":"mc","q":"Everybody left the building when the fire alarm ___.","o":["went off","carried on","stepped up","spread out"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>go off</b> = start ringing."},
      {"type":"mc","q":"Planting trees in the streets helps to ___ the summer temperatures.","o":["keep down","bring back","wipe out","round up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>keep down</b> = stop something from rising."},
      {"type":"mc","q":"When you're in the forest, ___ the red signs on the trees.","o":["look out for","carry on","cut out","die down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>look out for</b> = watch carefully to find something."},
      {"type":"mc","q":"My teacher ___ that my essay was far too long.","o":["pointed out","took over","bounced back","kept down"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>point out</b> = tell someone a fact."},
      {"type":"mc","q":"At the meeting, the students ___ an idea for a school garden.","o":["put forward","went off","wiped out","spread out"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>put forward</b> = suggest an idea."},
      {"type":"mc","q":"Every evening the shepherd ___ the goats and brings them back to the farm.","o":["rounds up","points out","cuts out","sets aside"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>round up</b> = bring animals together."},
      {"type":"mc","q":"Part of the budget has been ___ for new computers.","o":["set aside","died down","carried on","looked out for"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>set aside</b> = keep for a special purpose."},
      {"type":"mc","q":"The search team ___ to cover as much ground as possible.","o":["spread out","went off","brought back","bounced back"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>spread out</b> = move apart to cover a large area."},
      {"type":"mc","q":"The council has ___ its campaign against litter.","o":["stepped up","died down","gone off","rounded up"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>step up</b> = increase."},
      {"type":"mc","q":"Some invasive plants can ___ a whole lake in a few years.","o":["take over","cut out","point out","carry on"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take over</b> = take control of a place."},
      {"type":"mc","q":"A single cold winter could ___ the whole population of butterflies.","o":["wipe out","put forward","keep down","set aside"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>wipe out</b> = destroy completely."}
    ]
  },
  colloc: {
    entries:[
      {"term":"call into question","key":"call","m":"make people doubt something","ex":"These results {call into question} the old theory.","ex2":"Nobody wants to {call into question} her honesty.","alt":["send","throw","push"]},
      {"term":"suffer a decline","key":"suffer","m":"go down in number or quality","ex":"Bee numbers could {suffer a decline} this year.","ex2":"Small towns often {suffer a decline} when factories close.","alt":["fall","drop","lose"]},
      {"term":"pose a threat","key":"pose","m":"be a danger","ex":"Pollution can {pose a threat} to wildlife.","ex2":"Strong winds may {pose a threat} to the coast.","alt":["do","set","bring"]},
      {"term":"implement measures","key":"implement","m":"put planned actions into practice","ex":"The city will {implement measures} to cut traffic.","ex2":"Schools must {implement measures} against bullying.","alt":["imply","improve","complete"]},
      {"term":"attract crowds","key":"attract","m":"make lots of people come","ex":"Street markets always {attract crowds} on Saturdays.","ex2":"Free concerts {attract crowds} from all over Spain.","alt":["pull","bring","draw"]},
      {"term":"take a shortcut","key":"take","m":"use a quicker way","ex":"Let's {take a shortcut} through the park.","ex2":"Don't {take a shortcut} across the fields.","alt":["make","do","get"]},
      {"term":"raise the alarm","key":"raise","m":"warn people that there is danger","ex":"If you see smoke, {raise the alarm}.","ex2":"Scientists continue to {raise the alarm} about plastic.","alt":["rise","lift","put"]},
      {"term":"conduct a survey","key":"conduct","m":"ask many people questions to get information","ex":"We want to {conduct a survey} of 200 students.","ex2":"The council will {conduct a survey} on transport.","alt":["make","lead","perform"]},
      {"term":"take steps","key":"take","m":"do things to deal with a problem","ex":"The school must {take steps} to reduce waste.","ex2":"We must {take steps} to protect the river.","alt":["make","do","give"]},
      {"term":"reach a peak","key":"reach","m":"get to the highest point","ex":"Visitor numbers {reach a peak} in August.","ex2":"Prices often {reach a peak} before the holidays.","alt":["arrive","get","achieve"]},
      {"term":"issue a warning","key":"issue","m":"officially tell people about a danger","ex":"The police {issue a warning} about fake emails every year.","ex2":"The weather service may {issue a warning} for snow.","alt":["make","say","tell"]},
      {"term":"follow a diet","key":"follow","m":"eat only what a plan allows","ex":"My sister and I {follow a diet} without meat.","ex2":"It's hard to {follow a diet} at Christmas.","alt":["keep","take","do"]},
      {"term":"lose weight","key":"lose","m":"become thinner","ex":"Cycling to work can help you {lose weight}.","ex2":"Exercise helps you {lose weight}.","alt":["miss","drop","reduce"]},
      {"term":"run a test","key":"run","m":"do a test to check something","ex":"The lab will {run a test} on the water.","ex2":"The doctor wants to {run a test} on your blood.","alt":["make","pass","go"]},
      {"term":"gain popularity","key":"gain","m":"become more popular","ex":"Padel continues to {gain popularity} in Spain.","ex2":"Shows like this {gain popularity} very fast.","alt":["win","earn","get"]},
      {"term":"keep track of","key":"keep","m":"record or follow changes","ex":"Rangers {keep track of} the wolves with collars.","ex2":"I {keep track of} my spending in an app.","alt":["take","hold","make"]}
    ],
    items:[
      {"type":"mc","q":"The leaked emails ___ the minister's version of events.","o":["called into question","took a shortcut","lost weight","gained popularity"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>call into question</b> = make people doubt something."},
      {"type":"mc","q":"Since the factory closed, the small town has ___.","o":["suffered a decline","raised the alarm","run a test","followed a diet"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>suffer a decline</b> = go down in number or quality."},
      {"type":"mc","q":"Rising sea levels ___ to many coastal cities.","o":["pose a threat","take steps","attract crowds","keep track of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>pose a threat</b> = be a danger."},
      {"type":"mc","q":"The government has ___ to reduce air pollution in big cities.","o":["implemented measures","lost weight","reached a peak","called into question"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>implement measures</b> = put planned actions into practice."},
      {"type":"mc","q":"The Christmas lights in the main square always ___.","o":["attract crowds","issue a warning","conduct a survey","suffer a decline"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>attract crowds</b> = make lots of people come."},
      {"type":"mc","q":"We were late, so we ___ through the car park.","o":["took a shortcut","posed a threat","gained popularity","ran a test"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take a shortcut</b> = use a quicker way."},
      {"type":"mc","q":"A passer-by ___ when he saw water coming under the door.","o":["raised the alarm","kept track of","followed a diet","reached a peak"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>raise the alarm</b> = warn people about danger."},
      {"type":"mc","q":"The magazine ___ to find out what teenagers read.","o":["conducted a survey","lost weight","took a shortcut","attracted crowds"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>conduct a survey</b> = ask many people questions."},
      {"type":"mc","q":"The hospital has ___ to cut waiting times.","o":["taken steps","suffered a decline","called into question","posed a threat"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>take steps</b> = do things to deal with a problem."},
      {"type":"mc","q":"Use of the swimming pool usually ___ in July.","o":["reaches a peak","issues a warning","implements measures","takes a shortcut"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>reach a peak</b> = get to the highest point."},
      {"type":"mc","q":"The coastguard has ___ about strong waves this weekend.","o":["issued a warning","gained popularity","followed a diet","kept track of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>issue a warning</b> = officially tell people about a danger."},
      {"type":"mc","q":"My brother is ___ that doesn't allow bread or pasta.","o":["following a diet","running a test","raising the alarm","reaching a peak"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>follow a diet</b> = eat only what a plan allows."},
      {"type":"mc","q":"She ___ after she started walking to work every day.","o":["lost weight","took steps","conducted a survey","attracted crowds"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>lose weight</b> = become thinner."},
      {"type":"mc","q":"Before opening the new bridge, engineers ___ with heavy lorries.","o":["ran a test","suffered a decline","posed a threat","lost weight"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>run a test</b> = do a test to check something."},
      {"type":"mc","q":"Cycling to school has ___ since the new bike lanes opened.","o":["gained popularity","raised the alarm","implemented measures","called into question"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>gain popularity</b> = become more popular."},
      {"type":"mc","q":"Scientists use tiny trackers to ___ the birds' journeys.","o":["keep track of","take a shortcut","follow a diet","issue a warning"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>keep track of</b> = record or follow changes."}
    ]
  },
  fixed: {
    entries:[
      {"term":"a testament to","key":"testament","m":"clear proof that something is good","ex":"The full stadium is {a testament to} the club's success.","ex2":"Her recovery is {a testament to} her strength.","alt":["proof","sign","symbol"]},
      {"term":"evidence of","key":"of","m":"facts that show something is true","ex":"There's no {evidence of} life on the moon.","ex2":"We found {evidence of} mice in the kitchen.","alt":["for","to","about"]},
      {"term":"as such","key":"such","m":"because of what it is","ex":"It's a holiday. {As such}, the shops are closed.","ex2":"He's the doctor and, {as such}, he decides.","alt":["so","well","much"]},
      {"term":"in moderation","key":"moderation","m":"not too much","ex":"Chocolate is fine {in moderation}.","ex2":"Use your phone {in moderation}.","alt":["moderate","modesty","measure"]},
      {"term":"contribute to","key":"to","m":"help to cause something","ex":"Stress can {contribute to} health problems.","ex2":"Everyone {contributed to} the project.","alt":["for","with","in"]},
      {"term":"refer to","key":"to","m":"mean or talk about","ex":"What does this symbol {refer to}?","ex2":"In this text, 'it' seems to {refer to} the river.","alt":["at","for","on"]},
      {"term":"combined with","key":"with","m":"together with","ex":"Rain {combined with} wind made the walk hard.","ex2":"Sleep {combined with} exercise helps you focus.","alt":["to","by","at"]},
      {"term":"on the decline","key":"on","m":"going down","ex":"Smoking is {on the decline}.","ex2":"Bird numbers are {on the decline}.","alt":["in","at","under"]},
      {"term":"on the rise","key":"on","m":"going up","ex":"House prices are {on the rise}.","ex2":"Online shopping is {on the rise}.","alt":["in","at","up"]},
      {"term":"under threat","key":"under","m":"in danger","ex":"The forest is {under threat} from fires.","ex2":"Many jobs are {under threat}.","alt":["in","on","at"]},
      {"term":"in the wild","key":"in","m":"in nature, not in a zoo","ex":"Pandas are rare {in the wild}.","ex2":"I've never seen a fox {in the wild}.","alt":["at","on","into"]},
      {"term":"in the event of","key":"event","m":"if something happens","ex":"{In the event of} fire, use the stairs.","ex2":"Call this number {in the event of} an accident.","alt":["case","fact","moment"]},
      {"term":"with regard to","key":"regard","m":"about","ex":"I'm writing {with regard to} your letter.","ex2":"{With regard to} prices, nothing has changed.","alt":["relation","respect","reference"]},
      {"term":"at random","key":"random","m":"without a plan or pattern","ex":"Five students were chosen {at random}.","ex2":"The winner is picked {at random}.","alt":["chance","luck","order"]},
      {"term":"in place of","key":"place","m":"instead of","ex":"Use honey {in place of} sugar.","ex2":"A new school was built {in place of} the old one.","alt":["stead","front","spite"]},
      {"term":"prior to","key":"prior","m":"before (formal)","ex":"Please arrive 15 minutes {prior to} the exam.","ex2":"{Prior to} the match, the team trained hard.","alt":["previous","former","ahead"]}
    ],
    items:[
      {"type":"mc","q":"The beautiful old buildings are ___ the skill of local craftsmen.","o":["a testament to","on the rise","at random","prior to"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>a testament to</b> = clear proof that something is good."},
      {"type":"mc","q":"The police found no ___ a break-in.","o":["evidence of","in place of","combined with","under threat"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>evidence of</b> = facts that show something is true."},
      {"type":"mc","q":"The park is a nature reserve and, ___, dogs must be kept on a lead.","o":["as such","in moderation","at random","on the decline"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>as such</b> = because of what it is."},
      {"type":"mc","q":"Coffee isn't bad for you if you drink it ___.","o":["in moderation","under threat","prior to","with regard to"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in moderation</b> = not too much."},
      {"type":"mc","q":"Too much screen time can ___ poor sleep.","o":["contribute to","refer to","in place of","as such"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>contribute to</b> = help to cause something."},
      {"type":"mc","q":"In this text, 'they' ___ the farmers, not the tourists.","o":["refers to","contributes to","combined with","evidence of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>refer to</b> = mean or talk about."},
      {"type":"mc","q":"Hard work ___ a bit of luck helped her win the prize.","o":["combined with","prior to","on the rise","in the wild"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>combined with</b> = together with."},
      {"type":"mc","q":"Sales of printed newspapers have been ___ for years.","o":["on the decline","in the event of","a testament to","at random"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>on the decline</b> = going down."},
      {"type":"mc","q":"The number of electric scooters in the city is ___.","o":["on the rise","in moderation","with regard to","in place of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>on the rise</b> = going up."},
      {"type":"mc","q":"The old cinema is ___ because the owners want to build flats.","o":["under threat","in the wild","as such","evidence of"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>under threat</b> = in danger."},
      {"type":"mc","q":"Lions ___ usually hunt at night.","o":["in the wild","on the rise","prior to","combined with"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in the wild</b> = in nature, not in a zoo."},
      {"type":"mc","q":"___ a power cut, the lifts will stop working.","o":["In the event of","With regard to","On the decline","A testament to"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in the event of</b> = if something happens."},
      {"type":"mc","q":"I have a question ___ the homework for Friday.","o":["with regard to","in moderation","under threat","at random"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>with regard to</b> = about."},
      {"type":"mc","q":"The computer chooses the questions ___, so every test is different.","o":["at random","in the wild","contribute to","on the rise"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>at random</b> = without a plan."},
      {"type":"mc","q":"Many cafés now offer oat milk ___ cow's milk.","o":["in place of","prior to","evidence of","as such"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>in place of</b> = instead of."},
      {"type":"mc","q":"All passengers must show their passports ___ boarding.","o":["prior to","combined with","in moderation","under threat"],"h":"Read the whole sentence. Which expression makes sense here?","e":"<b>prior to</b> = before."}
    ]
  },
  tests: [
    { title:"The village festival",
      body:"Every spring, a small village near Teruel holds a festival that [1] from all over the region. In the past, it [2] because young people were moving to the cities. Now it's [3] again. The best moment is when the shepherds [4] the goats in the main square. Visitors are asked to [5] pickpockets, as the square gets very busy. The festival's success is [6] the hard work of the villagers.",
      gaps:[
        {"k":"colloc","t":"attract crowds","o":["attracts crowds","poses a threat","loses weight","runs a test"]},
        {"k":"colloc","t":"suffer a decline","o":["suffered a decline","took a shortcut","issued a warning","gained popularity"]},
        {"k":"fixed","t":"on the rise","o":["on the rise","in moderation","at random","prior to"]},
        {"k":"phrasal","t":"round up","o":["round up","cut out","point out","die down"]},
        {"k":"phrasal","t":"look out for","o":["look out for","bounce back","keep down","set aside"]},
        {"k":"fixed","t":"a testament to","o":["a testament to","in place of","in the wild","with regard to"]}
      ]},
    { title:"Healthy habits",
      body:"Last year I decided to [1] for a few months. I didn't [2] anything I loved; I just ate it [3]. I also started walking to school and, when I was late, I never [4]. After three months I had [5], and I felt much better. Walking every day, [6] better sleep, made a huge difference.",
      gaps:[
        {"k":"colloc","t":"follow a diet","o":["follow a diet","raise the alarm","conduct a survey","pose a threat"]},
        {"k":"phrasal","t":"cut out","o":["cut out","round up","go off","wipe out"]},
        {"k":"fixed","t":"in moderation","o":["in moderation","under threat","on the decline","in the event of"]},
        {"k":"colloc","t":"take a shortcut","o":["took a shortcut","reached a peak","suffered a decline","kept track of"]},
        {"k":"colloc","t":"lose weight","o":["lost weight","implemented measures","attracted crowds","issued a warning"]},
        {"k":"fixed","t":"combined with","o":["combined with","prior to","at random","as such"]}
      ]},
    { title:"Saving the frogs",
      body:"Frogs are [1] all over the world. Scientists say that a fungus could [2] whole populations. Some local councils have [3] to protect ponds, and in some areas frogs have started to [4]. Volunteers help to [5] the frogs every spring. Even so, experts [6] that there is still a lot to do.",
      gaps:[
        {"k":"fixed","t":"under threat","o":["under threat","in moderation","at random","in place of"]},
        {"k":"phrasal","t":"wipe out","o":["wipe out","carry on","put forward","go off"]},
        {"k":"colloc","t":"implement measures","o":["implemented measures","lost weight","followed a diet","took a shortcut"]},
        {"k":"phrasal","t":"bounce back","o":["bounce back","die down","cut out","round up"]},
        {"k":"colloc","t":"keep track of","o":["keep track of","raise the alarm","gain popularity","suffer a decline"]},
        {"k":"phrasal","t":"point out","o":["point out","take over","step up","spread out"]}
      ]}
  ]
};

const EXAMS = [
  { id:"linguaskill", name:"Linguaskill", weeks:[ CLASS_2026_12_16, CLASS_2026_11_25, CLASS_2026_11_11, CLASS_2026_11_04, CLASS_2026_10_28 ] },
  { id:"first", name:"B2 First", weeks:[] },
  { id:"advanced", name:"C1 Advanced", weeks:[] },
  { id:"proficiency", name:"C2 Proficiency", weeks:[] }
];
