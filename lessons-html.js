/* HTML Rickshaw: all 18 chapters. Edit lessons and questions here; the game logic is in app.js.
   Every text is ['English', 'বাংলা'].
   Chapter: id, place, name, tags (editor buttons), teach (lessons), wrong ([bad, good, why]), q (questions).
   Never change an id after students have started: saved progress uses it.
   Question types (t):
     mcq    o: options, the FIRST one is correct (they are shuffled)    c: code to show
     fill   c: code with ___ blanks                                      a: answers in order
     order  b: blocks in the right order                                 x: extra wrong blocks    alt: other accepted results
     bug    l: lines, a: number of the wrong line (from 0), f: the fixed line
     write  g: the target HTML, s: starting code */
registerModule({
id:'html', name:['HTML Rickshaw', 'HTML রিকশা'], kind:'html',
about:['Ride across Dhaka and learn to build web pages, from your first tag to board-style tables.', 'ঢাকা ঘুরতে ঘুরতে ওয়েব পেজ বানানো শেখো, প্রথম ট্যাগ থেকে বোর্ড ধাঁচের টেবিল পর্যন্ত।'],
notes:[
['<html> <head> <body>', ['Whole page, information, visible part', 'পুরো পেজ, তথ্য, দৃশ্যমান অংশ']],
['<title>', ['Name on the browser tab', 'ব্রাউজার ট্যাবের নাম']],
['<h1> … <h6>', ['Headings, large to small', 'হেডিং, বড় থেকে ছোট']],
['<p>', ['Paragraph', 'প্যারাগ্রাফ']],
['<br> <hr>', ['New line; horizontal line', 'নতুন লাইন; আনুভূমিক রেখা']],
['<b> <i> <u> <s>', ['Bold, italic, underline, strike', 'বোল্ড, ইটালিক, আন্ডারলাইন, কাটা লেখা']],
['<sub> <sup>', ['Below the line; above the line', 'লাইনের নিচে; লাইনের উপরে']],
['<font>', ['color, face, size (1 to 7)', 'color, face, size (১ থেকে ৭)']],
['align bgcolor', ['Position; background colour', 'অবস্থান; পটভূমির রং']],
['<ol> <ul> <li>', ['Numbered list, bullets, item', 'নম্বর তালিকা, বুলেট, আইটেম']],
['type start', ['List marker; first number', 'তালিকার চিহ্ন; শুরুর সংখ্যা']],
['<a>', ['Link: href, target', 'লিংক: href, target']],
['<img>', ['Image: src, alt, width, height', 'ছবি: src, alt, width, height']],
['<table>', ['Table: border', 'টেবিল: border']],
['<tr> <th> <td>', ['Row, heading cell, data cell', 'সারি, হেডিং সেল, ডেটা সেল']],
['colspan rowspan', ['Join columns; join rows', 'কলাম একত্র; সারি একত্র']]
],
chapters:[
{id:'intro', place:['Uttara', 'উত্তরা'], name:['What HTML is', 'HTML কী'],
tags:['<b></b>'],
teach:[
{h:['Meet HTML', 'HTML-এর পরিচয়'], p:['HTML means HyperText Markup Language. It is the language web pages are written in. You write tags, and a browser such as Chrome reads them and shows a page. HTML describes a page. It is not a programming language like C.', 'HTML মানে HyperText Markup Language। এই ভাষায় ওয়েব পেজ লেখা হয়। তুমি ট্যাগ লেখো, আর Chrome-এর মতো ব্রাউজার সেগুলো পড়ে পেজ দেখায়। HTML পেজের বর্ণনা দেয়। এটি C-এর মতো প্রোগ্রামিং ভাষা নয়।'], syn:'<tag>content</tag>', eg:'I am learning <b>HTML</b>.'},
{h:['Tag, element, attribute', 'ট্যাগ, এলিমেন্ট, অ্যাট্রিবিউট'], p:['A tag is a word inside < and >. An opening tag, its content and the closing tag together make an element. An attribute gives extra information in the opening tag as name="value". Tags that have a closing tag are container tags. Tags without one, like <br>, are empty tags.', '< ও >-এর ভেতরের শব্দকে ট্যাগ বলে। শুরুর ট্যাগ, লেখা ও শেষ ট্যাগ মিলে হয় এলিমেন্ট। শুরুর ট্যাগে name="value" আকারে বাড়তি তথ্য দেয় অ্যাট্রিবিউট। যে ট্যাগের শেষ ট্যাগ আছে তা কনটেইনার ট্যাগ। <br>-এর মতো যার শেষ ট্যাগ নেই তা এম্পটি ট্যাগ।'], syn:'<tag attribute="value">content</tag>', eg:'<font color="blue">Padma</font><br>\n<b>Meghna</b>'}
],
wrong:[
['<b>Dhaka<b>', '<b>Dhaka</b>', ['The closing tag needs a slash.', 'শেষ ট্যাগে স্ল্যাশ (/) লাগে।']],
['b Dhaka /b', '<b>Dhaka</b>', ['Tags must be inside < and >.', 'ট্যাগ < ও >-এর ভেতরে লিখতে হয়।']]
],
q:[
{id:'full', t:'mcq', q:['What is the full form of HTML?', 'HTML-এর পূর্ণরূপ কী?'], o:['HyperText Markup Language', 'HighText Machine Language', 'HyperText Making Links', 'Hyper Transfer Markup Language'], e:['It is a markup language: it marks up text with tags.', 'এটি মার্কআপ ভাষা: ট্যাগ দিয়ে লেখাকে চিহ্নিত করে।']},
{id:'browser', t:'mcq', q:['What reads an HTML file and shows it as a page?', 'কোনটি HTML ফাইল পড়ে পেজ হিসেবে দেখায়?'], o:[['A web browser', 'ওয়েব ব্রাউজার'], ['A C compiler', 'C কম্পাইলার'], ['A calculator', 'ক্যালকুলেটর'], ['A printer', 'প্রিন্টার']], e:['Chrome, Firefox and Edge are browsers.', 'Chrome, Firefox ও Edge হলো ব্রাউজার।']},
{id:'ext', t:'mcq', q:['Which extension does an HTML file use?', 'HTML ফাইলের এক্সটেনশন কোনটি?'], o:['.html', '.http', '.doc', '.web'], e:['Both .html and .htm work.', '.html ও .htm দুটিই চলে।']},
{id:'close', t:'fill', q:['Close the tag.', 'ট্যাগটি বন্ধ করো।'], c:'<b>Bangladesh<___>', a:['/b'], e:['Same name, with a slash in front.', 'একই নাম, আগে একটি স্ল্যাশ।']},
{id:'attr', t:'mcq', c:'<font color="red">Rose</font>', q:['Which part is the attribute?', 'কোন অংশটি অ্যাট্রিবিউট?'], o:['color', 'font', 'Rose', '</font>'], e:['font is the tag, color is the attribute and red is its value.', 'font হলো ট্যাগ, color অ্যাট্রিবিউট এবং red তার মান।']},
{id:'empty', t:'mcq', q:['Which one is an empty tag?', 'কোনটি এম্পটি ট্যাগ?'], o:['<br>', '<p>', '<b>', '<title>'], e:['br, hr and img have no closing tag.', 'br, hr ও img-এর শেষ ট্যাগ নেই।']}
]},

{id:'page', place:['Airport', 'এয়ারপোর্ট'], name:['Basic page structure', 'পেজের মূল কাঠামো'],
tags:['<html></html>', '<head></head>', '<title></title>', '<body></body>'],
teach:[
{h:['The page skeleton', 'পেজের কাঠামো'], p:['Every page has the same skeleton. <html> wraps everything. <head> holds information about the page, and the <title> inside it shows on the browser tab. <body> holds everything people see.', 'সব পেজের কাঠামো একই। <html> সবকিছুকে ঘিরে রাখে। <head>-এ পেজ সম্পর্কে তথ্য থাকে, আর তার ভেতরের <title> ব্রাউজারের ট্যাবে দেখায়। যা চোখে দেখা যায়, সব থাকে <body>-তে।'], syn:'<html>\n<head><title>...</title></head>\n<body>...</body>\n</html>', eg:'<html>\n<head>\n<title>My page</title>\n</head>\n<body>\nHello Bangladesh\n</body>\n</html>'}
],
wrong:[
['<body><title>Hi</title></body>', '<head><title>Hi</title></head>', ['The title goes in the head, not the body.', 'title বসে head-এ, body-তে নয়।']],
['<html><body></html></body>', '<html><body></body></html>', ['The tag opened last must close first.', 'যে ট্যাগ শেষে খোলে, সেটি আগে বন্ধ হয়।']]
],
q:[
{id:'close', t:'fill', q:['Close the tag.', 'ট্যাগটি বন্ধ করো।'], c:'<title>My College<___>', a:['/title'], e:['A closing tag is the same name with a slash in front.', 'শেষ ট্যাগে একই নামের আগে স্ল্যাশ (/) বসে।']},
{id:'build', t:'order', q:['Build a page: the tab says My College, the page says Welcome.', 'পেজ বানাও: ট্যাবে My College, পেজে Welcome।'], b:['<html>', '<head>', '<title>My College</title>', '</head>', '<body>', 'Welcome', '</body>', '</html>'], e:['head comes first, then body, and both sit inside html.', 'আগে head, পরে body, দুটিই html-এর ভেতরে।']},
{id:'tab', t:'mcq', q:['Which tag\'s text shows on the browser tab?', 'কোন ট্যাগের লেখা ব্রাউজারের ট্যাবে দেখায়?'], o:['<title>', '<body>', '<html>', '<b>'], e:['title names the page.', 'title পেজের নাম দেয়।']},
{id:'skeleton', t:'fill', q:['Complete the skeleton.', 'কাঠামোটি সম্পূর্ণ করো।'], c:'<html>\n<___>\n<title>ICT</title>\n</head>\n<___>\nChapter 4\n</body>\n<___>', a:['head', 'body', '/html'], e:['The first tag opened is the last one closed.', 'যে ট্যাগ প্রথমে খোলে, সেটি সবার শেষে বন্ধ হয়।']},
{id:'bug', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['<html>', '<head><title>Notes<title></head>', '<body>', 'Hello', '</body>', '</html>'], a:1, f:'<head><title>Notes</title></head>', e:['The closing title tag has no slash.', 'title-এর শেষ ট্যাগে স্ল্যাশ নেই।']},
{id:'write', t:'write', q:['Write a full page. The tab says School and the page says Hello.', 'সম্পূর্ণ পেজ লেখো। ট্যাবে School, পেজে Hello।'], g:'<html>\n<head>\n<title>School</title>\n</head>\n<body>\nHello\n</body>\n</html>', s:'<html>\n\n</html>', e:['Every HTML page starts from this skeleton.', 'সব HTML পেজ এই কাঠামো দিয়ে শুরু হয়।']}
]},

{id:'heading', place:['Khilkhet', 'খিলক্ষেত'], name:['Headings', 'হেডিং'],
tags:['<h1></h1>', '<h2></h2>', '<h3></h3>'],
teach:[
{h:['Six sizes of heading', 'ছয় মাপের হেডিং'], p:['Headings are titles inside the page. <h1> is the largest and <h6> is the smallest. A heading is bold and always starts on its own line.', 'হেডিং হলো পেজের ভেতরের শিরোনাম। <h1> সবচেয়ে বড়, <h6> সবচেয়ে ছোট। হেডিং মোটা অক্ষরে আসে এবং সবসময় নতুন লাইনে শুরু হয়।'], syn:'<h1>Heading</h1>  ...  <h6>Heading</h6>', eg:'<h1>Bangladesh</h1>\n<h3>Rivers</h3>\n<h6>Padma</h6>'}
],
wrong:[
['<h1>News</h2>', '<h1>News</h1>', ['Open and close with the same number.', 'একই সংখ্যা দিয়ে শুরু ও শেষ করতে হয়।']],
['<h7>News</h7>', '<h6>News</h6>', ['Headings stop at h6.', 'হেডিং h6 পর্যন্তই আছে।']]
],
q:[
{id:'largest', t:'mcq', q:['Which tag makes the largest heading?', 'কোন ট্যাগ সবচেয়ে বড় হেডিং তৈরি করে?'], o:['<h1>', '<h6>', '<h7>', '<head>'], e:['Headings run from h1 (largest) to h6 (smallest).', 'হেডিং h1 (সবচেয়ে বড়) থেকে h6 (সবচেয়ে ছোট) পর্যন্ত।']},
{id:'close', t:'fill', q:['Complete the smallest heading.', 'সবচেয়ে ছোট হেডিংটি সম্পূর্ণ করো।'], c:'<___>Page 5<___>', a:['h6', '/h6'], e:['A bigger number means a smaller heading.', 'সংখ্যা যত বড়, হেডিং তত ছোট।']},
{id:'h1', t:'write', q:['Write Notice as the largest heading.', 'Notice লেখাটি সবচেয়ে বড় হেডিংয়ে লেখো।'], g:'<h1>Notice</h1>', s:'', e:['Opening tag, text, closing tag.', 'শুরুর ট্যাগ, লেখা, শেষ ট্যাগ।']},
{id:'bug', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['<h1>School magazine</h1>', '<h2>Poems</h1>', '<h2>Stories</h2>'], a:1, f:'<h2>Poems</h2>', e:['It opened with h2, so it must close with /h2.', 'h2 দিয়ে শুরু, তাই /h2 দিয়ে শেষ হবে।']},
{id:'order', t:'order', q:['Show Result as a big heading with Science as a smaller heading below it.', 'Result বড় হেডিং, তার নিচে Science ছোট হেডিং দেখাও।'], b:['<h1>', 'Result', '</h1>', '<h3>', 'Science', '</h3>'], e:['Finish the first heading before starting the next.', 'প্রথম হেডিং শেষ করে পরেরটি শুরু করো।']},
{id:'write', t:'write', q:['Write an h1 heading Dhaka College, then an h2 heading Notice.', 'h1 হেডিং Dhaka College, তারপর h2 হেডিং Notice লেখো।'], g:'<h1>Dhaka College</h1>\n<h2>Notice</h2>', s:'', e:['Use h1 for the main title and h2 for the part below it.', 'মূল শিরোনামে h1, তার নিচের অংশে h2 ব্যবহার করো।']}
]},

{id:'text', place:['Mirpur', 'মিরপুর'], name:['Paragraphs and text formatting', 'প্যারাগ্রাফ ও টেক্সট ফরম্যাটিং'],
tags:['<p></p>', '<b></b>', '<i></i>', '<u></u>', '<s></s>'],
teach:[
{h:['Paragraphs', 'প্যারাগ্রাফ'], p:['<p> makes a paragraph. The browser leaves a little space above and below it. Pressing Enter in your code does not make a new line on the page, only tags do.', '<p> দিয়ে প্যারাগ্রাফ হয়। ব্রাউজার এর উপরে ও নিচে একটু ফাঁকা রাখে। কোডে Enter চাপলে পেজে নতুন লাইন হয় না, ট্যাগ দিলে হয়।'], syn:'<p>Your text</p>', eg:'<p>Dhaka is the capital.</p>\n<p>It stands on the Buriganga.</p>'},
{h:['Bold, italic, underline, strike', 'বোল্ড, ইটালিক, আন্ডারলাইন, স্ট্রাইক'], p:['<b> makes text bold, <i> italic, <u> underlined, and <s> draws a line through it. You can put one inside another. Close the inner one first.', '<b> লেখা মোটা করে, <i> বাঁকা করে, <u> নিচে দাগ দেয়, আর <s> মাঝ বরাবর কাটে। একটির ভেতরে আরেকটি বসানো যায়। ভেতরেরটি আগে বন্ধ করতে হয়।'], syn:'<b>...</b>  <i>...</i>  <u>...</u>  <s>...</s>', eg:'<b>Bold</b> <i>Italic</i> <u>Underline</u> <s>Cut</s>\n<p><b><i>Bold and italic</i></b></p>'}
],
wrong:[
['<p>First line<p>', '<p>First line</p>', ['Close the paragraph with a slash.', 'স্ল্যাশ দিয়ে প্যারাগ্রাফ বন্ধ করো।']],
['<b><i>HSC</b></i>', '<b><i>HSC</i></b>', ['i opened last, so it closes first.', 'i শেষে খুলেছে, তাই আগে বন্ধ হবে।']]
],
q:[
{id:'p', t:'fill', q:['Make this a paragraph.', 'এটিকে প্যারাগ্রাফ বানাও।'], c:'<___>I live in Dhaka<___>', a:['p', '/p'], e:['p opens the paragraph and /p closes it.', 'p দিয়ে প্যারাগ্রাফ শুরু, /p দিয়ে শেষ।']},
{id:'write-p', t:'write', q:['Write My school as a paragraph.', 'My school লেখাটি প্যারাগ্রাফে লেখো।'], g:'<p>My school</p>', s:'My school', e:['Opening tag, text, closing tag.', 'শুরুর ট্যাগ, লেখা, শেষ ট্যাগ।']},
{id:'bug', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['<p>Flood news</p>', '<p>Water is rising<p>', '<p>Stay safe</p>'], a:1, f:'<p>Water is rising</p>', e:['The paragraph must close with a slash.', 'প্যারাগ্রাফ স্ল্যাশসহ বন্ধ করতে হবে।']},
{id:'bold', t:'write', q:['Write Bangladesh in bold.', 'Bangladesh লেখাটি বোল্ড করো।'], g:'<b>Bangladesh</b>', s:'Bangladesh', e:['Put tags on both sides of the word.', 'শব্দের দুই পাশে ট্যাগ বসাও।']},
{id:'strike', t:'mcq', q:['Which tag draws a line through the text?', 'কোন ট্যাগ লেখার মাঝ বরাবর দাগ টানে?'], o:['<s>', '<b>', '<i>', '<sub>'], e:['s stands for strikethrough.', 's মানে strikethrough।']},
{id:'nest', t:'order', q:['Make HSC bold and italic.', 'HSC লেখাটি বোল্ড ও ইটালিক করো।'], b:['<b>', '<i>', 'HSC', '</i>', '</b>'], alt:['<i><b>HSC</b></i>'], e:['The tag opened last closes first.', 'যে ট্যাগ শেষে খোলে, সেটি আগে বন্ধ হয়।']},
{id:'underline', t:'write', q:['Write Exam on Sunday with only the word Sunday underlined.', 'Exam on Sunday লেখো, শুধু Sunday শব্দটির নিচে দাগ থাকবে।'], g:'Exam on <u>Sunday</u>', s:'Exam on Sunday', e:['Wrap only the word you want to change.', 'যে শব্দ বদলাতে চাও, শুধু সেটিকে ঘিরে দাও।']},
{id:'price', t:'write', q:['Show the old price 500 cut out, then the new price 400 in bold.', 'পুরোনো দাম 500 কাটা দেখাও, তারপর নতুন দাম 400 বোল্ড করো।'], g:'<s>500</s> <b>400</b>', s:'', e:['Close s before you open b.', 'b খোলার আগে s বন্ধ করো।']}
]},

{id:'br', place:['Banani', 'বনানী'], name:['Line breaks and lines', 'লাইন ব্রেক ও আনুভূমিক রেখা'],
tags:['<br>', '<hr>', '<p></p>'],
teach:[
{h:['br and hr', 'br ও hr'], p:['<br> moves the next words to a new line without extra space. <hr> draws a line across the page. Both are empty tags, so they have no closing tag.', '<br> পরের লেখাকে বাড়তি ফাঁকা ছাড়াই নতুন লাইনে নেয়। <hr> পেজ জুড়ে একটি আনুভূমিক রেখা আঁকে। দুটিই এম্পটি ট্যাগ, তাই শেষ ট্যাগ নেই।'], syn:'text<br>text\n<hr>', eg:'House 12<br>Road 5<br>Dhanmondi\n<hr>\nPhone: 555-0123'}
],
wrong:[
['Dhaka</br>Sylhet', 'Dhaka<br>Sylhet', ['br has no closing tag. Write <br>.', 'br-এর শেষ ট্যাগ নেই। <br> লেখো।']],
['<hr>Title</hr>', 'Title\n<hr>', ['hr does not wrap text. It is a line by itself.', 'hr লেখাকে ঘিরে রাখে না। এটি নিজেই একটি রেখা।']]
],
q:[
{id:'br', t:'fill', q:['Put the two words on separate lines.', 'শব্দ দুটি আলাদা লাইনে দেখাও।'], c:'Dhaka<___>Chattogram', a:['br'], e:['br is an empty tag, so it has no closing tag.', 'br একটি এম্পটি ট্যাগ, তাই এর শেষ ট্যাগ নেই।']},
{id:'which', t:'mcq', q:['Which tag draws a horizontal line?', 'কোন ট্যাগ আনুভূমিক রেখা আঁকে?'], o:['<hr>', '<br>', '<line>', '<u>'], e:['hr stands for horizontal rule.', 'hr মানে horizontal rule।']},
{id:'two-p', t:'write', q:['Write two paragraphs. The first is Bangla. The second has Physics and Chemistry on separate lines.', 'দুটি প্যারাগ্রাফ লেখো। প্রথমটি Bangla। দ্বিতীয়টিতে Physics ও Chemistry আলাদা লাইনে।'], g:'<p>Bangla</p>\n<p>Physics<br>Chemistry</p>', s:'', e:['br goes inside the second paragraph.', 'br বসে দ্বিতীয় প্যারাগ্রাফের ভেতরে।']},
{id:'address', t:'write', q:['Write Mitu, then Class 11 on the next line, then a horizontal line.', 'Mitu লেখো, পরের লাইনে Class 11, তারপর একটি আনুভূমিক রেখা।'], g:'Mitu<br>Class 11\n<hr>', s:'Mitu Class 11', e:['br goes between the two lines and hr at the end.', 'দুই লাইনের মাঝে br, শেষে hr।']},
{id:'bug', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['<p>Morning class<br>8 am</p>', '<hr>Break</hr>', '<p>Evening class<br>4 pm</p>'], a:1, f:'<hr>Break', e:['hr has no closing tag.', 'hr-এর শেষ ট্যাগ নেই।']},
{id:'h2hr', t:'write', q:['Write an h2 heading My school, a horizontal line, then a paragraph I study here.', 'h2 হেডিং My school, তারপর আনুভূমিক রেখা, তারপর প্যারাগ্রাফ I study here লেখো।'], g:'<h2>My school</h2>\n<hr>\n<p>I study here</p>', s:'', e:['Tags one after another show from top to bottom.', 'ট্যাগ পরপর লিখলে উপর থেকে নিচে দেখায়।']}
]},

{id:'style', place:['Gulshan', 'গুলশান'], name:['Subscript and superscript', 'সাবস্ক্রিপ্ট ও সুপারস্ক্রিপ্ট'],
tags:['<sub></sub>', '<sup></sup>', '<br>'],
teach:[
{h:['Below and above the line', 'লাইনের নিচে ও উপরে'], p:['<sub> puts small text below the line, as in chemical formulas. <sup> puts small text above the line, as in powers. To remember: sub goes down like a submarine.', '<sub> ছোট লেখাকে লাইনের নিচে বসায়, যেমন রাসায়নিক সংকেতে। <sup> উপরে বসায়, যেমন ঘাতে। মনে রাখো: সাবমেরিনের মতো sub নিচে যায়।'], syn:'H<sub>2</sub>O\nx<sup>2</sup>', eg:'Water: H<sub>2</sub>O<br>\nArea: πr<sup>2</sup>'}
],
wrong:[
['H<sup>2</sup>O', 'H<sub>2</sub>O', ['The 2 in water goes below, so use sub.', 'পানির সংকেতে ২ নিচে থাকে, তাই sub।']],
['x<sup>2 + y<sup>2', 'x<sup>2</sup> + y<sup>2</sup>', ['Close each power, or everything after it stays raised.', 'প্রতিটি ঘাত বন্ধ করো, না হলে পরের সব লেখা উপরে থেকে যায়।']]
],
q:[
{id:'h2o', t:'fill', q:['Write H₂O.', 'H₂O লেখো।'], c:'H<___>2<___>O', a:['sub', '/sub'], e:['sub lowers the text. sup raises it.', 'sub লেখা নিচে নামায়, sup উপরে তোলে।']},
{id:'which', t:'mcq', q:['Which code shows 10³?', 'কোন কোডে 10³ দেখাবে?'], o:['10<sup>3</sup>', '10<sub>3</sub>', '<sup>10</sup>3', '10<up>3</up>'], e:['The power is raised, so it needs sup.', 'ঘাত উপরে থাকে, তাই sup।']},
{id:'co2', t:'write', q:['Write the formula CO₂.', 'CO₂ সংকেতটি লেখো।'], g:'CO<sub>2</sub>', s:'CO2', e:['Only the 2 goes inside sub.', 'শুধু 2 থাকবে sub-এর ভেতরে।']},
{id:'bug', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['H<sub>2</sub>O<br>', 'x<sup>2</sub><br>', 'CO<sub>2</sub>'], a:1, f:'x<sup>2</sup><br>', e:['sup must close with /sup.', 'sup বন্ধ হবে /sup দিয়ে।']},
{id:'h2so4', t:'write', q:['Write the formula H₂SO₄.', 'H₂SO₄ সংকেতটি লেখো।'], g:'H<sub>2</sub>SO<sub>4</sub>', s:'', e:['Each small number gets its own sub.', 'প্রতিটি ছোট সংখ্যার জন্য আলাদা sub।']},
{id:'square', t:'write', q:['Write (a+b)² = a² + 2ab + b² using tags.', 'ট্যাগ দিয়ে (a+b)² = a² + 2ab + b² লেখো।'], g:'(a+b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>', s:'(a+b)', e:['Each power gets its own sup pair.', 'প্রতিটি ঘাতের জন্য আলাদা sup জোড়া লাগে।']}
]},

{id:'font', place:['Mohakhali', 'মহাখালী'], name:['Font and text attributes', 'ফন্ট ও টেক্সট অ্যাট্রিবিউট'],
tags:['<font color="" size=""></font>', '<p align="center"></p>', '<body bgcolor=""></body>'],
teach:[
{h:['The font tag', 'font ট্যাগ'], p:['<font> changes how text looks. color sets the colour, face sets the font, and size goes from 1 (smallest) to 7 (largest). The HSC book uses this tag. Modern websites use CSS for the same job.', '<font> লেখার চেহারা বদলায়। color রং দেয়, face ফন্ট ঠিক করে, আর size ১ (সবচেয়ে ছোট) থেকে ৭ (সবচেয়ে বড়)। HSC বইয়ে এই ট্যাগ আছে। আধুনিক ওয়েবসাইটে এ কাজ CSS করে।'], syn:'<font color="red" size="5" face="Arial">...</font>', eg:'<font color="red" size="6">Big red</font><br>\n<font color="green" face="Courier New">Green</font>'},
{h:['Alignment and background', 'অ্যালাইনমেন্ট ও পটভূমি'], p:['align on a heading or paragraph moves the text: left, center or right. bgcolor on <body> or a table cell sets the background colour.', 'হেডিং বা প্যারাগ্রাফে align লেখার অবস্থান ঠিক করে: left, center বা right। <body> বা টেবিলের সেলে bgcolor পটভূমির রং দেয়।'], syn:'<p align="center">...</p>\n<body bgcolor="yellow">', eg:'<body bgcolor="lightyellow">\n<h2 align="center">Notice</h2>\n<p align="right">Principal</p>\n</body>'}
],
wrong:[
['<font colour="red">', '<font color="red">', ['HTML uses the American spelling color.', 'HTML-এ বানান color, colour নয়।']],
['<font color=red size="5>', '<font color="red" size="5">', ['Every value needs both quotes.', 'প্রতিটি মানের দুই পাশে কোট লাগে।']]
],
q:[
{id:'color-face', t:'fill', q:['Show the text in red Arial.', 'লেখাটি লাল রঙে Arial ফন্টে দেখাও।'], c:'<font ___="red" ___="Arial">Bangladesh</font>', a:['color', 'face'], e:['Attributes go inside the opening tag as name="value".', 'অ্যাট্রিবিউট শুরুর ট্যাগে name="value" আকারে বসে।']},
{id:'size', t:'mcq', q:['What is the largest value for size in the font tag?', 'font ট্যাগে size-এর সবচেয়ে বড় মান কত?'], o:['7', '6', '10', '100'], e:['size runs from 1 to 7. Normal text is 3.', 'size ১ থেকে ৭ পর্যন্ত। সাধারণ লেখা ৩।']},
{id:'red5', t:'write', q:['Write Welcome in red with size 5.', 'Welcome লেখাটি লাল রঙে ও size 5-এ লেখো।'], g:'<font color="red" size="5">Welcome</font>', s:'Welcome', e:['The order of the attributes does not matter.', 'অ্যাট্রিবিউটের ক্রম আগে-পরে হলে সমস্যা নেই।']},
{id:'bg', t:'fill', q:['Give the page a yellow background.', 'পেজের পটভূমি হলুদ করো।'], c:'<body ___="yellow">', a:['bgcolor'], e:['bgcolor means background colour.', 'bgcolor মানে background color।']},
{id:'bug', t:'bug', q:['The text is not blue. Which line is wrong?', 'লেখাটি নীল হচ্ছে না। কোন লাইনটি ভুল?'], l:['<h2 align="center">Sky</h2>', '<font face="blue">The sky is blue</font>', '<p align="right">Rafi</p>'], a:1, f:'<font color="blue">The sky is blue</font>', e:['face is for a font name. color sets the colour.', 'face ফন্টের নামের জন্য। রং দেয় color।']},
{id:'center', t:'write', q:['Write an h2 heading Sports Day in the centre, then a paragraph Come early on the right.', 'মাঝখানে h2 হেডিং Sports Day, তারপর ডান পাশে প্যারাগ্রাফ Come early লেখো।'], g:'<h2 align="center">Sports Day</h2>\n<p align="right">Come early</p>', s:'', e:['align goes in the opening tag.', 'align শুরুর ট্যাগে বসে।']}
]},

{id:'list', place:['Farmgate', 'ফার্মগেট'], name:['Ordered lists', 'অর্ডার্ড লিস্ট'],
tags:['<ol></ol>', '<li></li>', '<ol type="A"></ol>'],
teach:[
{h:['Lists with numbers', 'নম্বর দেওয়া তালিকা'], p:['<ol> means ordered list. Each item goes in its own <li>. The browser writes the numbers for you. type changes the marker: 1, A, a, I or i. start sets the first number.', '<ol> মানে ordered list। প্রতিটি আইটেম থাকে আলাদা <li>-তে। নম্বর ব্রাউজার নিজেই বসায়। type চিহ্ন বদলায়: 1, A, a, I বা i। start প্রথম সংখ্যা ঠিক করে।'], syn:'<ol type="1" start="1">\n<li>...</li>\n</ol>', eg:'<ol>\n<li>Wake up</li>\n<li>Read</li>\n</ol>\n<ol type="I" start="4">\n<li>Physics</li>\n<li>ICT</li>\n</ol>'}
],
wrong:[
['<ol>1. Rice</ol>', '<ol><li>Rice</li></ol>', ['Use li, and do not type the number yourself.', 'li ব্যবহার করো, নিজে নম্বর লিখবে না।']],
['<li>Rice</li>', '<ol><li>Rice</li></ol>', ['Items need an ol or ul around them.', 'আইটেমের চারপাশে ol বা ul লাগে।']]
],
q:[
{id:'build', t:'order', q:['Build a numbered list: Rice, then Fish.', 'নম্বর তালিকা বানাও: আগে Rice, পরে Fish।'], b:['<ol>', '<li>Rice</li>', '<li>Fish</li>', '</ol>'], x:['<ul>'], e:['The items sit between ol and its closing tag.', 'আইটেমগুলো ol-এর শুরু ও শেষ ট্যাগের মাঝে থাকে।']},
{id:'type', t:'mcq', q:['Which list shows I, II, III?', 'কোন তালিকায় I, II, III দেখাবে?'], o:['<ol type="I">', '<ol type="1">', '<ol type="i">', '<ol type="A">'], e:['Capital I gives capital Roman numbers. Small i gives i, ii, iii.', 'বড় I দিলে বড় হাতের রোমান সংখ্যা, ছোট i দিলে i, ii, iii আসে।']},
{id:'three', t:'write', q:['Write this numbered list.', 'এই নম্বর তালিকাটি লেখো।'], g:'<ol>\n<li>Input</li>\n<li>Process</li>\n<li>Output</li>\n</ol>', s:'<ol>\n\n</ol>', e:['Each item needs its own li pair.', 'প্রতিটি আইটেমের আলাদা li জোড়া লাগে।']},
{id:'type-start', t:'fill', q:['Use small Roman numbers, starting from iii.', 'ছোট হাতের রোমান সংখ্যায়, iii থেকে শুরু করো।'], c:'<ol ___="i" ___="3">\n<li>Table</li>\n<li>Image</li>\n</ol>', a:['type', 'start'], e:['type can be 1, A, a, I or i. start is always an ordinary number.', 'type হতে পারে 1, A, a, I বা i। start-এ সবসময় সাধারণ সংখ্যা বসে।']},
{id:'type-a', t:'write', q:['Write this list. The markers are A and B.', 'তালিকাটি লেখো। চিহ্ন হবে A ও B।'], g:'<ol type="A">\n<li>Physics</li>\n<li>Biology</li>\n</ol>', s:'', e:['type="A" gives capital letters.', 'type="A" দিলে বড় হাতের অক্ষর আসে।']},
{id:'start', t:'write', q:['Write a list numbered 5 and 6 with the items Fatima and Karim.', '5 ও 6 নম্বর দিয়ে তালিকা লেখো, আইটেম Fatima ও Karim।'], g:'<ol start="5">\n<li>Fatima</li>\n<li>Karim</li>\n</ol>', s:'', e:['start sets the first number. The rest follow by themselves.', 'start প্রথম সংখ্যা ঠিক করে। বাকিগুলো নিজে থেকেই আসে।']}
]},

{id:'ul', place:['Karwan Bazar', 'কারওয়ান বাজার'], name:['Unordered and nested lists', 'আনঅর্ডার্ড ও নেস্টেড লিস্ট'],
tags:['<ul></ul>', '<li></li>', '<ol></ol>'],
teach:[
{h:['Lists with bullets', 'বুলেট দেওয়া তালিকা'], p:['<ul> means unordered list. It uses bullets because the order does not matter. type can be disc, circle or square.', '<ul> মানে unordered list। ক্রম জরুরি নয় বলে এতে বুলেট থাকে। type হতে পারে disc, circle বা square।'], syn:'<ul type="square">\n<li>...</li>\n</ul>', eg:'<ul>\n<li>Potato</li>\n<li>Onion</li>\n</ul>\n<ul type="square">\n<li>Egg</li>\n</ul>'},
{h:['A list inside a list', 'তালিকার ভেতরে তালিকা'], p:['Put the inner list inside an <li>, before that <li> closes. This is called nesting.', 'ভেতরের তালিকাটি একটি <li>-এর মধ্যে রাখো, সেই <li> বন্ধ হওয়ার আগে। একে নেস্টিং বলে।'], syn:'<li>Item\n<ul>...</ul>\n</li>', eg:'<ul>\n<li>Vegetables\n<ol>\n<li>Potato</li>\n<li>Onion</li>\n</ol>\n</li>\n<li>Fish</li>\n</ul>'}
],
wrong:[
['<ul><ul>Tea</ul></ul>', '<ul><li>Tea</li></ul>', ['Items are li. ul is only the outer wrapper.', 'আইটেম হলো li। ul শুধু বাইরের আবরণ।']],
['<li>Fish</li>\n<ul>...</ul>', '<li>Fish\n<ul>...</ul>\n</li>', ['The inner list goes before the closing /li.', 'ভেতরের তালিকা বসে /li-এর আগে।']]
],
q:[
{id:'which', t:'mcq', q:['Which tag makes a list with bullets?', 'কোন ট্যাগ বুলেট তালিকা তৈরি করে?'], o:['<ul>', '<ol>', '<li>', '<bl>'], e:['ul is unordered (bullets). ol is ordered (numbers).', 'ul মানে unordered (বুলেট)। ol মানে ordered (নম্বর)।']},
{id:'ul', t:'write', q:['Write this bulleted list.', 'এই বুলেট তালিকাটি লেখো।'], g:'<ul>\n<li>Pen</li>\n<li>Book</li>\n<li>Scale</li>\n</ul>', s:'<ul>\n\n</ul>', e:['Same li tags as in ol, only the wrapper changes.', 'li একই থাকে, শুধু বাইরের ট্যাগ বদলায়।']},
{id:'bug', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['<ul>', '<li>Tea</li>', '<ul>Milk</ul>', '<li>Sugar</li>', '</ul>'], a:2, f:'<li>Milk</li>', e:['Every item uses li. ul is only the outer wrapper.', 'প্রতিটি আইটেমে li লাগে। ul শুধু বাইরের আবরণ।']},
{id:'square', t:'fill', q:['Make the bullets square.', 'বুলেটগুলো বর্গাকার করো।'], c:'<ul ___="___">\n<li>Rice</li>\n</ul>', a:['type', 'square'], e:['type can be disc, circle or square.', 'type হতে পারে disc, circle বা square।']},
{id:'nested', t:'write', q:['Write a list inside a list: a numbered list with Science, and bullets Physics and Chemistry inside that item. Then item Arts.', 'তালিকার ভেতরে তালিকা লেখো: নম্বর তালিকায় Science, ওই আইটেমের ভেতরে বুলেটে Physics ও Chemistry। তারপর Arts।'], g:'<ol>\n<li>Science\n<ul>\n<li>Physics</li>\n<li>Chemistry</li>\n</ul>\n</li>\n<li>Arts</li>\n</ol>', s:'<ol>\n<li>Science\n\n</li>\n\n</ol>', e:['The inner ul goes before the closing li of Science.', 'ভেতরের ul বসে Science-এর li বন্ধ হওয়ার আগে।']}
]},

{id:'link', place:['Dhanmondi', 'ধানমন্ডি'], name:['Hyperlinks', 'হাইপারলিংক'],
tags:['<a href=""></a>', ' target="_blank"', 'http://'],
teach:[
{h:['Linking pages', 'পেজে পেজে লিংক'], p:['<a> turns text into a link. href holds the address. For a page in the same folder, the file name is enough. target="_blank" opens the link in a new tab.', '<a> লেখাকে লিংক বানায়। href-এ থাকে গন্তব্যের ঠিকানা। একই ফোল্ডারের পেজ হলে শুধু ফাইলের নামই যথেষ্ট। target="_blank" দিলে নতুন ট্যাবে খোলে।'], syn:'<a href="address" target="_blank">text</a>', eg:'<a href="result.html">Result</a><br>\n<a href="http://www.example.com" target="_blank">Visit</a>'},
{h:['Email and same-page links', 'ইমেইল ও একই পেজের লিংক'], p:['mailto: before an email address opens the email app. # with an id jumps to that place on the same page.', 'ইমেইল ঠিকানার আগে mailto: দিলে ইমেইল অ্যাপ খোলে। # ও id দিলে একই পেজের ওই জায়গায় যায়।'], syn:'<a href="mailto:me@example.com">\n<a href="#part2">', eg:'<a href="mailto:me@example.com">Email me</a><br>\n<a href="#end">Go to the end</a>\n<p id="end">The end</p>'}
],
wrong:[
['<a src="index.html">Home</a>', '<a href="index.html">Home</a>', ['Links use href. Images use src.', 'লিংকে href, ছবিতে src।']],
['<a href="www.example.com">', '<a href="http://www.example.com">', ['Another website needs http:// or https:// in front.', 'অন্য ওয়েবসাইটের আগে http:// বা https:// লাগে।']]
],
q:[
{id:'href', t:'fill', q:['Complete the link.', 'লিংকটি সম্পূর্ণ করো।'], c:'<a ___="http://www.example.com">Visit<___>', a:['href', '/a'], e:['href holds the address. The link text goes between the tags.', 'href-এ ঠিকানা থাকে। লিংকের লেখা বসে দুই ট্যাগের মাঝে।']},
{id:'result', t:'order', q:['Link the word Result to result.html.', 'Result শব্দটিকে result.html-এর সাথে লিংক করো।'], b:['<a href="result.html">', 'Result', '</a>'], x:['<a src="result.html">', '<link>'], e:['A page in the same folder needs only its file name.', 'একই ফোল্ডারের পেজের জন্য শুধু ফাইলের নাম দিলেই হয়।']},
{id:'home', t:'write', q:['Link the text Home to index.html.', 'Home লেখাটিকে index.html-এর সাথে লিংক করো।'], g:'<a href="index.html">Home</a>', s:'Home', e:['a, href, address, text, closing a.', 'a, href, ঠিকানা, লেখা, তারপর a বন্ধ।']},
{id:'mail', t:'mcq', q:['Which link opens the email app?', 'কোন লিংকে ইমেইল অ্যাপ খোলে?'], o:['<a href="mailto:me@example.com">', '<a href="me@example.com">', '<mail to="me@example.com">', '<a mail="me@example.com">'], e:['mailto: tells the browser this is an email address.', 'mailto: ব্রাউজারকে জানায় এটি ইমেইল ঠিকানা।']},
{id:'hash', t:'bug', q:['The link should jump down the same page. Which line is wrong?', 'লিংকটি একই পেজের নিচে যাওয়ার কথা। কোন লাইনটি ভুল?'], l:['<a href="table">Go to tables</a>', '<p>Some text</p>', '<h2 id="table">Tables</h2>'], a:0, f:'<a href="#table">Go to tables</a>', e:['A jump inside the page needs #.', 'একই পেজের ভেতরে যেতে # লাগে।']},
{id:'blank', t:'write', q:['Link Our College to http://www.example.edu.bd and open it in a new tab.', 'Our College লেখাটিকে http://www.example.edu.bd-এর সাথে লিংক করো, যেন নতুন ট্যাবে খোলে।'], g:'<a href="http://www.example.edu.bd" target="_blank">Our College</a>', s:'<a >Our College</a>', e:['Two attributes are separated by a space.', 'দুটি অ্যাট্রিবিউটের মাঝে ফাঁকা জায়গা থাকে।']}
]},

{id:'img', place:['Shahbagh', 'শাহবাগ'], name:['Images', 'ছবি'],
tags:['<img src="">', ' width=""', ' height=""', ' alt=""'],
teach:[
{h:['Showing a picture', 'ছবি দেখানো'], p:['<img> shows a picture. src is the file name, width and height set its size in pixels, and alt is the text shown if the picture cannot load. img is an empty tag. JPEG, PNG and GIF are the usual formats.', '<img> ছবি দেখায়। src হলো ফাইলের নাম, width ও height পিক্সেলে মাপ দেয়, আর ছবি লোড না হলে alt-এর লেখা দেখায়। img এম্পটি ট্যাগ। সাধারণত JPEG, PNG ও GIF ফরম্যাট ব্যবহৃত হয়।'], syn:'<img src="file.jpg" width="200" height="120" alt="text">', eg:'<img src="river.jpg" width="160" height="90" alt="A boat on a river">'}
],
wrong:[
['<img href="a.jpg">', '<img src="a.jpg">', ['Images use src.', 'ছবিতে src লাগে।']],
['<img src="river">', '<img src="river.jpg">', ['Write the file extension too.', 'ফাইলের এক্সটেনশনও লিখতে হবে।']]
],
q:[
{id:'src', t:'fill', q:['Show the picture river.jpg.', 'river.jpg ছবিটি দেখাও।'], c:'<___ ___="river.jpg">', a:['img', 'src'], e:['src means source.', 'src মানে source বা উৎস।']},
{id:'alt', t:'mcq', q:['What does alt do?', 'alt-এর কাজ কী?'], o:[['Shows text when the image cannot load', 'ছবি লোড না হলে লেখা দেখায়'], ['Sets the height of the image', 'ছবির উচ্চতা ঠিক করে'], ['Turns the image into a link', 'ছবিকে লিংক বানায়'], ['Moves the image to the centre', 'ছবিকে মাঝখানে নেয়']], e:['Screen readers also read alt aloud for blind users.', 'দৃষ্টিপ্রতিবন্ধীদের জন্য স্ক্রিন রিডারও alt পড়ে শোনায়।']},
{id:'bug', t:'bug', q:['The picture does not appear. Which line is wrong?', 'ছবি দেখা যাচ্ছে না। কোন লাইনটি ভুল?'], l:['<body>', '<p>Our river</p>', '<img href="river.jpg" width="200">', '</body>'], a:2, f:'<img src="river.jpg" width="200">', e:['Images use src. Links use href.', 'ছবিতে src, আর লিংকে href ব্যবহৃত হয়।']},
{id:'size', t:'write', q:['Show river.jpg, 160 wide and 90 high.', 'river.jpg ছবিটি ১৬০ প্রস্থ ও ৯০ উচ্চতায় দেখাও।'], g:'<img src="river.jpg" width="160" height="90">', s:'<img >', e:['All three attributes go in the one tag.', 'তিনটি অ্যাট্রিবিউটই একই ট্যাগে বসে।']},
{id:'format', t:'mcq', q:['Which file can img show?', 'img কোন ফাইলটি দেখাতে পারে?'], o:['photo.png', 'photo.docx', 'photo.mp3', 'photo.xls'], e:['PNG is an image format. The others are not images.', 'PNG ছবির ফরম্যাট। বাকিগুলো ছবি নয়।']},
{id:'link', t:'order', q:['Make a picture that opens big.html when clicked.', 'এমন ছবি দাও যেটিতে ক্লিক করলে big.html খোলে।'], b:['<a href="big.html">', '<img src="river.jpg">', '</a>'], x:['</img>'], e:['Put the img tag where the link text would go.', 'লিংকের লেখার জায়গায় img ট্যাগ বসাও।']}
]},

{id:'table', place:['Nilkhet', 'নীলক্ষেত'], name:['Tables', 'টেবিল'],
tags:['<table border="1"></table>', '<tr></tr>', '<td></td>'],
teach:[
{h:['Table, row, cell', 'টেবিল, সারি, সেল'], p:['Build a table from the outside in. <table> is the whole table, <tr> is one row, and <td> is one cell in that row. border="1" draws the lines. Without it you see no lines.', 'টেবিল বাইরে থেকে ভেতরের দিকে বানাতে হয়। <table> পুরো টেবিল, <tr> একটি সারি, <td> সেই সারির একটি সেল। border="1" দাগ আঁকে। না দিলে দাগ দেখা যায় না।'], syn:'<table border="1">\n<tr><td>...</td></tr>\n</table>', eg:'<table border="1">\n<tr><td>Rice</td><td>60</td></tr>\n<tr><td>Dal</td><td>120</td></tr>\n</table>'}
],
wrong:[
['<table><td>A</td></table>', '<table><tr><td>A</td></tr></table>', ['Cells need a row around them.', 'সেলের চারপাশে একটি সারি (tr) লাগে।']],
['<tr><td>A</tr></td>', '<tr><td>A</td></tr>', ['Close the cell before the row.', 'সারির আগে সেল বন্ধ করো।']]
],
q:[
{id:'first', t:'fill', q:['One row, one cell. Fill in the tags.', 'এক সারি, এক সেল। ট্যাগগুলো বসাও।'], c:'<table border="1">\n<___><___>ICT</td></tr>\n</table>', a:['tr', 'td'], e:['Table, then row, then cell.', 'আগে টেবিল, তারপর সারি, তারপর সেল।']},
{id:'build', t:'order', q:['Build a table with one row: Roll, then Name.', 'এক সারির টেবিল বানাও: আগে Roll, পরে Name।'], b:['<table border="1">', '<tr>', '<td>Roll</td>', '<td>Name</td>', '</tr>', '</table>'], e:['Two cells in the same row sit side by side.', 'একই সারির দুটি সেল পাশাপাশি বসে।']},
{id:'border', t:'mcq', q:['Which attribute draws the table\'s lines?', 'কোন অ্যাট্রিবিউট টেবিলের দাগ আঁকে?'], o:['border', 'line', 'hr', 'width'], e:['border="1" gives thin lines.', 'border="1" দিলে সরু দাগ আসে।']},
{id:'one-row', t:'write', q:['Write this one-row table with border 1.', 'border 1 দিয়ে এই এক সারির টেবিলটি লেখো।'], g:'<table border="1">\n<tr><td>A</td><td>B</td></tr>\n</table>', s:'<table border="1">\n\n</table>', e:['One tr holding two td.', 'একটি tr-এর ভেতরে দুটি td।']},
{id:'one-col', t:'write', q:['Write a table with border 1 that has two rows with one cell each: Morning, then Evening.', 'border 1 দিয়ে দুই সারির টেবিল লেখো, প্রতি সারিতে একটি সেল: Morning, তারপর Evening।'], g:'<table border="1">\n<tr><td>Morning</td></tr>\n<tr><td>Evening</td></tr>\n</table>', s:'<table border="1">\n\n</table>', e:['Cells in the same column come from different rows.', 'একই কলামের সেলগুলো আলাদা সারি থেকে আসে।']},
{id:'two-by-two', t:'write', q:['Write this 2 by 2 table with border 1 and td cells.', 'border 1 ও td দিয়ে ২×২ টেবিলটি লেখো।'], g:'<table border="1">\n<tr><td>1</td><td>2</td></tr>\n<tr><td>3</td><td>4</td></tr>\n</table>', s:'<table border="1">\n\n</table>', e:['Finish one row before starting the next.', 'একটি সারি শেষ করে পরেরটি শুরু করো।']}
]},

{id:'cells', place:['Lalbagh', 'লালবাগ'], name:['Rows, headers and data cells', 'সারি, হেডার ও ডেটা সেল'],
tags:['<tr></tr>', '<th></th>', '<td></td>', '<table border="1"></table>'],
teach:[
{h:['Header cells', 'হেডার সেল'], p:['<th> is a header cell. Its text is bold and centred. Use it for column names, and <td> for the data. Every row should have the same number of cells.', '<th> হলো হেডার সেল। এর লেখা মোটা ও মাঝখানে থাকে। কলামের নামে <th>, আর তথ্যে <td> ব্যবহার করো। প্রতিটি সারিতে সেলের সংখ্যা সমান থাকা উচিত।'], syn:'<tr><th>...</th><th>...</th></tr>\n<tr><td>...</td><td>...</td></tr>', eg:'<table border="1">\n<tr><th>Name</th><th>GPA</th></tr>\n<tr><td>Rafi</td><td>5.00</td></tr>\n<tr><td>Mitu</td><td>4.83</td></tr>\n</table>'}
],
wrong:[
['<td><tr>A</tr></td>', '<tr><td>A</td></tr>', ['td goes inside tr.', 'tr-এর ভেতরে td বসে।']],
['<tr><th>Name</td></tr>', '<tr><th>Name</th></tr>', ['th closes with /th.', 'th বন্ধ হয় /th দিয়ে।']]
],
q:[
{id:'th', t:'mcq', q:['Which tag makes a bold, centred heading cell?', 'কোন ট্যাগ মোটা ও মাঝখানে লেখা হেডিং সেল বানায়?'], o:['<th>', '<td>', '<tr>', '<h1>'], e:['th means table header.', 'th মানে table header।']},
{id:'fill', t:'fill', q:['Complete the row of headings.', 'হেডিংয়ের সারিটি সম্পূর্ণ করো।'], c:'<tr><___>Roll</th><th>Name<___></tr>', a:['th', '/th'], e:['Each header cell opens and closes with th.', 'প্রতিটি হেডার সেল th দিয়ে শুরু ও শেষ হয়।']},
{id:'bug', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['<table border="1">', '<tr><th>Name</th><th>GPA</th></tr>', '<td><tr>Rafi</tr><tr>5.00</tr></td>', '</table>'], a:2, f:'<tr><td>Rafi</td><td>5.00</td></tr>', e:['td goes inside tr, never the other way round.', 'tr-এর ভেতরে td বসে, উল্টোটা নয়।']},
{id:'count', t:'mcq', c:'<table border="1">\n<tr><th>A</th><th>B</th><th>C</th></tr>\n<tr><td>1</td><td>2</td><td>3</td></tr>\n</table>', q:['How many rows and columns does this table have?', 'এই টেবিলে কয়টি সারি ও কলাম আছে?'], o:[['2 rows, 3 columns', '২ সারি, ৩ কলাম'], ['3 rows, 2 columns', '৩ সারি, ২ কলাম'], ['2 rows, 6 columns', '২ সারি, ৬ কলাম'], ['6 rows, 1 column', '৬ সারি, ১ কলাম']], e:['Count tr for rows. Count the cells in one tr for columns.', 'tr গুনলে সারি, এক tr-এর সেল গুনলে কলাম।']},
{id:'marks', t:'write', q:['Write this table with border 1. The top row uses heading cells.', 'border 1 দিয়ে টেবিলটি লেখো। উপরের সারিতে হেডিং সেল হবে।'], g:'<table border="1">\n<tr><th>Roll</th><th>Name</th></tr>\n<tr><td>1</td><td>Mitu</td></tr>\n<tr><td>2</td><td>Rafi</td></tr>\n</table>', s:'', e:['Three tr, one for each row.', 'তিনটি সারির জন্য তিনটি tr।']}
]},

{id:'colspan', place:['Motijheel', 'মতিঝিল'], name:['Colspan', 'কলস্প্যান'],
tags:['<tr></tr>', '<td></td>', '<th></th>', ' colspan="2"'],
teach:[
{h:['One cell across columns', 'কলাম জুড়ে একটি সেল'], p:['colspan="2" makes a cell as wide as two columns. That row then needs fewer cells. Check: in every row, cells plus spans must add up to the same number of columns.', 'colspan="2" একটি সেলকে দুই কলামের সমান চওড়া করে। তখন ওই সারিতে সেল কম লাগে। মিলিয়ে দেখো: প্রতিটি সারিতে সেল ও span মিলে কলামের সংখ্যা সমান হতে হবে।'], syn:'<td colspan="2">...</td>', eg:'<table border="1">\n<tr><th colspan="2">Marks</th></tr>\n<tr><td>ICT</td><td>85</td></tr>\n</table>'}
],
wrong:[
['<tr><td colspan="2">A</td><td></td></tr>', '<tr><td colspan="2">A</td></tr>', ['Leave out the cell that the span covers.', 'span যে সেল ঢেকে ফেলে, সেটি লিখবে না।']],
['<td calspan="2">', '<td colspan="2">', ['The spelling is colspan: col for column.', 'বানান colspan: col মানে column।']]
],
q:[
{id:'marks', t:'fill', q:['Make Marks stretch over the two columns below it.', 'Marks সেলটি নিচের দুই কলাম জুড়ে দাও।'], c:'<table border="1">\n<tr><th ___="2">Marks</th></tr>\n<tr><td>ICT</td><td>85</td></tr>\n</table>', a:['colspan'], e:['colspan joins columns, so the cell grows sideways.', 'colspan কলাম একত্র করে, তাই সেল পাশে বাড়ে।']},
{id:'three', t:'fill', q:['Title must cover all three columns. Which number?', 'Title তিনটি কলামই জুড়ে থাকবে। কোন সংখ্যা?'], c:'<table border="1">\n<tr><th colspan="___">Title</th></tr>\n<tr><td>A</td><td>B</td><td>C</td></tr>\n</table>', a:['3'], e:['Count the cells in the full row: three.', 'পূর্ণ সারির সেল গুনে দেখো: তিনটি।']},
{id:'way', t:'mcq', q:['In which direction does colspan make a cell bigger?', 'colspan সেলকে কোন দিকে বড় করে?'], o:[['Sideways, across columns', 'পাশাপাশি, কলাম জুড়ে'], ['Downwards, across rows', 'নিচের দিকে, সারি জুড়ে'], ['In both directions', 'দুই দিকেই'], ['It makes the cell smaller', 'সেল ছোট করে']], e:['Columns stand side by side, so colspan goes sideways.', 'কলাম পাশাপাশি থাকে, তাই colspan পাশে বাড়ে।']},
{id:'top', t:'write', q:['Write this table with border 1. Use td cells.', 'border 1 দিয়ে টেবিলটি লেখো। td ব্যবহার করো।'], g:'<table border="1">\n<tr><td colspan="2">A</td></tr>\n<tr><td>B</td><td>C</td></tr>\n</table>', s:'<table border="1">\n<tr></tr>\n<tr></tr>\n</table>', e:['The first row has only one td because it covers both columns.', 'প্রথম সারিতে একটিই td, কারণ সেটি দুই কলাম জুড়ে আছে।']},
{id:'bug', t:'bug', q:['The table has two columns, but one row is too wide.', 'টেবিলে দুটি কলাম, কিন্তু একটি সারি বেশি চওড়া।'], l:['<table border="1">', '<tr><td colspan="2">Result</td><td></td></tr>', '<tr><td>ICT</td><td>A+</td></tr>', '</table>'], a:1, f:'<tr><td colspan="2">Result</td></tr>', e:['The span already fills both columns, so the extra td must go.', 'span দুই কলামই ভরে ফেলেছে, তাই অতিরিক্ত td বাদ যাবে।']},
{id:'right', t:'write', q:['Write this table with border 1. Use td cells.', 'border 1 দিয়ে টেবিলটি লেখো। td ব্যবহার করো।'], g:'<table border="1">\n<tr><td>A</td><td>B</td><td>C</td></tr>\n<tr><td>D</td><td colspan="2">E</td></tr>\n</table>', s:'<table border="1">\n\n</table>', e:['Second row: 1 cell plus a span of 2 makes 3 columns.', 'দ্বিতীয় সারি: ১টি সেল আর ২-এর span মিলে ৩ কলাম।']}
]},

{id:'rowspan', place:['Gulistan', 'গুলিস্তান'], name:['Rowspan', 'রোস্প্যান'],
tags:['<tr></tr>', '<td></td>', '<th></th>', ' rowspan="2"'],
teach:[
{h:['One cell down rows', 'সারি জুড়ে একটি সেল'], p:['rowspan="2" makes a cell as tall as two rows. Write it in the first row it covers. The rows below leave that cell out.', 'rowspan="2" একটি সেলকে দুই সারির সমান লম্বা করে। যে সারি থেকে শুরু, সেখানেই লিখতে হয়। নিচের সারিতে ওই সেল আর লিখতে হয় না।'], syn:'<td rowspan="2">...</td>', eg:'<table border="1">\n<tr><td rowspan="2">Science</td><td>Physics</td></tr>\n<tr><td>Chemistry</td></tr>\n</table>'}
],
wrong:[
['<table border="1">\n<tr><td rowspan="2">A</td><td>B</td></tr>\n<tr><td></td><td>C</td></tr>\n</table>', '<table border="1">\n<tr><td rowspan="2">A</td><td>B</td></tr>\n<tr><td>C</td></tr>\n</table>', ['A already fills the first place in row two.', 'দ্বিতীয় সারির প্রথম জায়গা A আগেই নিয়েছে।']],
['<tr rowspan="2">', '<td rowspan="2">', ['rowspan belongs to a cell, not to a row.', 'rowspan সেলে বসে, সারিতে নয়।']]
],
q:[
{id:'science', t:'fill', q:['Make Science cover both rows.', 'Science সেলটি দুই সারি জুড়ে দাও।'], c:'<table border="1">\n<tr><td ___="2">Science</td><td>Physics</td></tr>\n<tr><td>Chemistry</td></tr>\n</table>', a:['rowspan'], e:['rowspan joins rows, so the cell grows downwards.', 'rowspan সারি একত্র করে, তাই সেল নিচের দিকে বাড়ে।']},
{id:'count', t:'mcq', c:'<tr><td rowspan="3">A</td><td>B</td></tr>\n<tr><td>C</td></tr>\n<tr><td>D</td></tr>', q:['How many rows does A cover?', 'A কয়টি সারি জুড়ে আছে?'], o:['3', '1', '2', '4'], e:['That is why the next two rows need only one td each.', 'তাই পরের দুই সারিতে একটি করে td লাগে।']},
{id:'left', t:'write', q:['Write this table with border 1. Use td cells.', 'border 1 দিয়ে টেবিলটি লেখো। td ব্যবহার করো।'], g:'<table border="1">\n<tr><td rowspan="2">A</td><td>B</td></tr>\n<tr><td>C</td></tr>\n</table>', s:'<table border="1">\n<tr></tr>\n<tr></tr>\n</table>', e:['The second row has only C, because A already fills the first column.', 'দ্বিতীয় সারিতে শুধু C, কারণ A আগেই প্রথম কলাম ভরে রেখেছে।']},
{id:'day', t:'order', q:['Build a table where Day covers two rows, with Sun above Mon.', 'এমন টেবিল বানাও যেখানে Day দুই সারি জুড়ে, পাশে উপরে Sun ও নিচে Mon।'], b:['<table border="1">', '<tr><td rowspan="2">Day</td><td>Sun</td></tr>', '<tr><td>Mon</td></tr>', '</table>'], x:['<tr><td colspan="2">Day</td><td>Sun</td></tr>'], e:['Down means rowspan. Sideways means colspan.', 'নিচের দিকে হলে rowspan, পাশে হলে colspan।']},
{id:'bug', t:'bug', q:['The second row is too wide. Which line is wrong?', 'দ্বিতীয় সারিটি বেশি চওড়া। কোন লাইনটি ভুল?'], l:['<table border="1">', '<tr><td rowspan="2">Rice</td><td>Boro</td></tr>', '<tr><td></td><td>Aman</td></tr>', '</table>'], a:2, f:'<tr><td>Aman</td></tr>', e:['Rice already covers that place, so no empty td is needed.', 'Rice ওই জায়গা আগেই ঢেকেছে, তাই খালি td লাগে না।']},
{id:'tall-right', t:'write', q:['Write this table with border 1. The tall cell is on the right.', 'border 1 দিয়ে টেবিলটি লেখো। লম্বা সেলটি ডান পাশে।'], g:'<table border="1">\n<tr><td>A</td><td rowspan="3">D</td></tr>\n<tr><td>B</td></tr>\n<tr><td>C</td></tr>\n</table>', s:'<table border="1">\n\n</table>', e:['D starts in the first row, so it is written there, after A.', 'D প্রথম সারি থেকে শুরু, তাই A-এর পরে সেখানেই লেখা হয়।']}
]},

{id:'mix', place:['Wari', 'ওয়ারী'], name:['Combined table challenges', 'মিশ্র টেবিল চ্যালেঞ্জ'],
tags:['<tr></tr>', '<td></td>', '<th></th>', ' colspan="2"', ' rowspan="2"'],
teach:[
{h:['A plan for any table', 'যেকোনো টেবিলের পরিকল্পনা'], p:['Count the columns and rows first. Write one empty <tr></tr> for each row. Then fill cells from left to right. Write a cell only in the row where it starts. Add colspan or rowspan last, then check that each row adds up.', 'আগে কলাম ও সারি গুনে নাও। প্রতিটি সারির জন্য একটি করে খালি <tr></tr> লেখো। তারপর বাম থেকে ডানে সেল বসাও। যে সারিতে সেল শুরু, শুধু সেখানেই লেখো। শেষে colspan বা rowspan দিয়ে প্রতি সারি মিলিয়ে দেখো।'], syn:'<td rowspan="2">...</td><td colspan="2">...</td>', eg:'<table border="1">\n<tr><td rowspan="2">A</td><td colspan="2">B</td></tr>\n<tr><td>C</td><td>D</td></tr>\n</table>'}
],
wrong:[
['<table border="1">\n<tr><td colspan="2">A</td></tr>\n<tr><td>B</td></tr>\n</table>', '<table border="1">\n<tr><td colspan="2">A</td></tr>\n<tr><td>B</td><td>C</td></tr>\n</table>', ['Row one is 2 wide, so row two needs 2 cells.', 'প্রথম সারি ২ কলাম চওড়া, তাই দ্বিতীয় সারিতে ২টি সেল লাগবে।']],
['<td colspan="2" rowspan="2"> for a tall cell', '<td rowspan="2">', ['Tall cells need rowspan only.', 'লম্বা সেলে শুধু rowspan লাগে।']]
],
q:[
{id:'which', t:'mcq', q:['A cell covers two rows and one column. What do you write?', 'একটি সেল দুই সারি ও এক কলাম জুড়ে আছে। কী লিখবে?'], o:['rowspan="2"', 'colspan="2"', 'rowspan="1"', 'border="2"'], e:['Two rows means rowspan 2.', 'দুই সারি মানে rowspan 2।']},
{id:'fill', t:'fill', q:['Roll covers two rows. Marks covers two columns.', 'Roll দুই সারি জুড়ে, Marks দুই কলাম জুড়ে।'], c:'<table border="1">\n<tr><td ___="2">Roll</td><td ___="2">Marks</td></tr>\n<tr><td>MCQ</td><td>CQ</td></tr>\n</table>', a:['rowspan', 'colspan'], e:['Down is rowspan, sideways is colspan.', 'নিচের দিকে rowspan, পাশে colspan।']},
{id:'roll-marks', t:'write', q:['Use rowspan and colspan together. Border 1, all td.', 'rowspan ও colspan একসাথে ব্যবহার করো। border 1, সব td।'], g:'<table border="1">\n<tr><td rowspan="2">Roll</td><td colspan="2">Marks</td></tr>\n<tr><td>MCQ</td><td>CQ</td></tr>\n<tr><td>1</td><td>22</td><td>45</td></tr>\n</table>', s:'', e:['Row two has two cells because Roll fills its first column.', 'দ্বিতীয় সারিতে দুটি সেল, কারণ Roll প্রথম কলাম ভরে রেখেছে।']},
{id:'corner', t:'write', q:['Write this table with border 1. Use td cells.', 'border 1 দিয়ে টেবিলটি লেখো। td ব্যবহার করো।'], g:'<table border="1">\n<tr><td colspan="2">A</td><td rowspan="2">B</td></tr>\n<tr><td>C</td><td>D</td></tr>\n</table>', s:'<table border="1">\n\n</table>', e:['B starts in row one, so it is written there. Row two has only C and D.', 'B প্রথম সারি থেকে শুরু, তাই সেখানেই লেখা। দ্বিতীয় সারিতে শুধু C ও D।']},
{id:'bug', t:'bug', q:['The table should be 3 columns wide. Which row is wrong?', 'টেবিলটি ৩ কলামের হওয়ার কথা। কোন সারি ভুল?'], l:['<table border="1">', '<tr><td colspan="3">Routine</td></tr>', '<tr><td>Sun</td><td colspan="3">ICT</td></tr>', '<tr><td>Mon</td><td>Bangla</td><td>English</td></tr>', '</table>'], a:2, f:'<tr><td>Sun</td><td colspan="2">ICT</td></tr>', e:['1 + 3 is 4 columns. It has to be 1 + 2.', '১ + ৩ = ৪ কলাম হয়ে যায়। হতে হবে ১ + ২।']},
{id:'routine', t:'write', q:['Write this routine with border 1. The top cell is th, the rest td.', 'border 1 দিয়ে রুটিনটি লেখো। উপরের সেল th, বাকিগুলো td।'], g:'<table border="1">\n<tr><th colspan="3">Routine</th></tr>\n<tr><td rowspan="2">Sun</td><td>9 am</td><td>ICT</td></tr>\n<tr><td>10 am</td><td>Physics</td></tr>\n</table>', s:'', e:['Three columns: row one is a span of 3, row two has 3 cells, row three has 2.', 'তিন কলাম: প্রথম সারিতে ৩-এর span, দ্বিতীয়টিতে ৩টি সেল, তৃতীয়টিতে ২টি।']}
]},

{id:'full', place:['Bangla Bazar', 'বাংলা বাজার'], name:['Making a complete page', 'সম্পূর্ণ পেজ তৈরি'],
tags:['<html></html>', '<head></head>', '<title></title>', '<body></body>', '<h1></h1>', '<p></p>', '<ul></ul>', '<li></li>'],
teach:[
{h:['Putting it all together', 'সব একসাথে'], p:['Start with the skeleton, then add content inside <body> from top to bottom: a heading, a paragraph, a list, a table. Write each closing tag as soon as you open one. Save the file with the extension .html and open it in a browser.', 'আগে কাঠামো লেখো, তারপর <body>-এর ভেতরে উপর থেকে নিচে কনটেন্ট দাও: হেডিং, প্যারাগ্রাফ, তালিকা, টেবিল। ট্যাগ খোলার সাথে সাথেই শেষ ট্যাগ লিখে ফেলো। ফাইলটি .html এক্সটেনশনে সেভ করে ব্রাউজারে খোলো।'], syn:'<html><head><title>...</title></head>\n<body>heading, text, list, table</body></html>', eg:'<html>\n<head>\n<title>My school</title>\n</head>\n<body>\n<h1>My school</h1>\n<p>Subjects I like:</p>\n<ul>\n<li>ICT</li>\n<li>Math</li>\n</ul>\n</body>\n</html>'}
],
wrong:[
['</body>\n<p>Bye</p>\n</html>', '<p>Bye</p>\n</body>\n</html>', ['Everything visible stays inside the body.', 'দৃশ্যমান সবকিছু body-এর ভেতরে থাকে।']],
['page.txt', 'page.html', ['The file must be saved as .html.', 'ফাইলটি .html নামে সেভ করতে হবে।']]
],
q:[
{id:'order', t:'order', q:['Put the page in order. The heading comes before the paragraph.', 'পেজটি সাজাও। হেডিং প্যারাগ্রাফের আগে থাকবে।'], b:['<html>', '<head><title>Club</title></head>', '<body>', '<h1>ICT Club</h1>', '<p>Join us</p>', '</body>', '</html>'], e:['head, then body, both inside html.', 'আগে head, পরে body, দুটিই html-এর ভেতরে।']},
{id:'club', t:'write', q:['Write a full page. Tab: Club. Page: h1 heading ICT Club, then a paragraph Join us today with today in bold.', 'সম্পূর্ণ পেজ লেখো। ট্যাবে Club। পেজে h1 হেডিং ICT Club, তারপর প্যারাগ্রাফ Join us today, যেখানে today বোল্ড।'], g:'<html>\n<head>\n<title>Club</title>\n</head>\n<body>\n<h1>ICT Club</h1>\n<p>Join us <b>today</b></p>\n</body>\n</html>', s:'<html>\n\n</html>', e:['The b tag stays inside the paragraph.', 'b ট্যাগটি প্যারাগ্রাফের ভেতরে থাকে।']},
{id:'admission', t:'write', q:['Write a full page. Tab: Admission. Page: a paragraph Notice, then a numbered list with Form and Photo.', 'সম্পূর্ণ পেজ লেখো। ট্যাবে Admission। পেজে প্যারাগ্রাফ Notice, তারপর নম্বর তালিকায় Form ও Photo।'], g:'<html>\n<head>\n<title>Admission</title>\n</head>\n<body>\n<p>Notice</p>\n<ol>\n<li>Form</li>\n<li>Photo</li>\n</ol>\n</body>\n</html>', s:'', e:['Skeleton first, then the content inside body.', 'আগে কাঠামো, তারপর body-এর ভেতরে কনটেন্ট।']},
{id:'river', t:'write', q:['Write a full page. Tab: Rivers. Page: h2 heading Padma, the picture river.jpg (160 wide, 90 high), a horizontal line, then the text Home linked to index.html.', 'সম্পূর্ণ পেজ লেখো। ট্যাবে Rivers। পেজে h2 হেডিং Padma, river.jpg ছবি (প্রস্থ 160, উচ্চতা 90), আনুভূমিক রেখা, তারপর index.html-এ লিংক করা Home।'], g:'<html>\n<head>\n<title>Rivers</title>\n</head>\n<body>\n<h2>Padma</h2>\n<img src="river.jpg" width="160" height="90">\n<hr>\n<a href="index.html">Home</a>\n</body>\n</html>', s:'', e:['Four parts, one after another inside the body.', 'body-এর ভেতরে পরপর চারটি অংশ।']},
{id:'result', t:'write', q:['Write a full page. Tab: Result. Page: h1 heading Result in the centre, then a table with border 1: headings Name and GPA, one row Mitu and 5.00.', 'সম্পূর্ণ পেজ লেখো। ট্যাবে Result। পেজে মাঝখানে h1 হেডিং Result, তারপর border 1-এর টেবিল: হেডিং Name ও GPA, এক সারিতে Mitu ও 5.00।'], g:'<html>\n<head>\n<title>Result</title>\n</head>\n<body>\n<h1 align="center">Result</h1>\n<table border="1">\n<tr><th>Name</th><th>GPA</th></tr>\n<tr><td>Mitu</td><td>5.00</td></tr>\n</table>\n</body>\n</html>', s:'', e:['align goes in the h1 tag.', 'align বসে h1 ট্যাগে।']}
]},

{id:'board', place:['Sadarghat', 'সদরঘাট'], name:['HSC board-style practical', 'HSC বোর্ড ধাঁচের ব্যবহারিক'],
tags:['<table border="1"></table>', '<tr></tr>', '<td></td>', '<th></th>', ' colspan="2"', ' rowspan="2"', '<ul></ul>', '<ol></ol>', '<li></li>', '<a href=""></a>', '<img src="">'],
teach:[
{h:['How board questions work', 'বোর্ডের প্রশ্ন কেমন হয়'], p:['Board questions show a finished page or table and ask for its HTML. Find the outer structure first, then write the inside of each cell. Lists, links and pictures can all go inside a <td>. Read your code once more and match every closing tag.', 'বোর্ডের প্রশ্নে একটি তৈরি পেজ বা টেবিল দেখিয়ে তার HTML লিখতে বলা হয়। আগে বাইরের কাঠামো বের করো, তারপর প্রতিটি সেলের ভেতর লেখো। <td>-এর ভেতরে তালিকা, লিংক, ছবি সবই বসে। শেষে একবার কোড পড়ে প্রতিটি শেষ ট্যাগ মিলিয়ে নাও।'], syn:'<td><ul><li>...</li></ul></td>\n<td><a href="..."><img src="..."></a></td>', eg:'<table border="1">\n<tr>\n<td><ol><li>Pen</li><li>Ink</li></ol></td>\n<td><img src="river.jpg" width="80" height="45"></td>\n</tr>\n</table>'}
],
wrong:[
['<td><li>Pen</li></td>', '<td><ul><li>Pen</li></ul></td>', ['li still needs ul or ol inside a cell.', 'সেলের ভেতরেও li-এর জন্য ul বা ol লাগে।']],
['<a><img href="x.html"></a>', '<a href="x.html"><img src="x.jpg"></a>', ['href goes on a and src goes on img.', 'href বসে a-তে, src বসে img-এ।']]
],
q:[
{id:'result', t:'write', q:['Write this table with border 1. The top row is th, the rest td.', 'border 1 দিয়ে টেবিলটি লেখো। উপরের সারিতে th, বাকিগুলো td।'], g:'<table border="1">\n<tr><th colspan="2">Result</th></tr>\n<tr><td>Physics</td><td>A+</td></tr>\n<tr><td>ICT</td><td>A</td></tr>\n</table>', s:'', e:['Two columns, so Result needs a span of 2.', 'দুটি কলাম, তাই Result-এর span ২।']},
{id:'link-img', t:'write', q:['Write a table with border 1 and two td cells. The first links ICT to ict.html. The second shows river.jpg, 80 wide and 45 high.', 'border 1 ও দুটি td দিয়ে টেবিল লেখো। প্রথমটিতে ICT, ict.html-এ লিংক করা। দ্বিতীয়টিতে river.jpg, প্রস্থ ৮০ ও উচ্চতা ৪৫।'], g:'<table border="1">\n<tr>\n<td><a href="ict.html">ICT</a></td>\n<td><img src="river.jpg" width="80" height="45"></td>\n</tr>\n</table>', s:'', e:['Links, images and lists can all go inside a cell.', 'সেলের ভেতরে লিংক, ছবি, তালিকা সবই বসানো যায়।']},
{id:'list-cell', t:'write', q:['Write this with border 1 and td cells. The second cell holds a bulleted list.', 'border 1 ও td দিয়ে লেখো। দ্বিতীয় সেলে বুলেট তালিকা আছে।'], g:'<table border="1">\n<tr>\n<td>Subjects</td>\n<td>\n<ul>\n<li>Bangla</li>\n<li>ICT</li>\n</ul>\n</td>\n</tr>\n</table>', s:'', e:['The whole ul sits between td and its closing tag.', 'পুরো ul বসে td-এর শুরু ও শেষ ট্যাগের মাঝে।']},
{id:'pic-link', t:'write', q:['The picture river.jpg (80 wide, 45 high) links to http://www.example.com and opens in a new tab. Below it, the formula H₂O in a paragraph.', 'river.jpg ছবিটি (প্রস্থ 80, উচ্চতা 45) http://www.example.com-এ লিংক করা, নতুন ট্যাবে খোলে। নিচে একটি প্যারাগ্রাফে H₂O।'], g:'<a href="http://www.example.com" target="_blank"><img src="river.jpg" width="80" height="45"></a>\n<p>H<sub>2</sub>O</p>', s:'', e:['The img goes where the link text would be.', 'লিংকের লেখার জায়গায় img বসে।']},
{id:'final', t:'write', q:['Write this table with border 1. The top row is th, the rest td. The last cell has a numbered list.', 'border 1 দিয়ে টেবিলটি লেখো। উপরের সারি th, বাকিগুলো td। শেষ সেলে নম্বর তালিকা আছে।'], g:'<table border="1">\n<tr><th>Group</th><th colspan="2">Subjects</th></tr>\n<tr><td rowspan="2">Science</td><td>Physics</td><td>Math</td></tr>\n<tr>\n<td colspan="2">\n<ol>\n<li>Biology</li>\n<li>ICT</li>\n</ol>\n</td>\n</tr>\n</table>', s:'', e:['If you can write this one, you are ready for the board.', 'এটি লিখতে পারলে তুমি বোর্ডের জন্য প্রস্তুত।']}
]}
]});
