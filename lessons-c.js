/* C Programming Adventure: all 9 levels, from zero up to the for, while and do-while loops. Edit lessons and questions here; the game logic is in app.js.
   Every text is ['English', 'বাংলা'].
   P`...` puts the lines you write inside a normal main() program, so the code stays exactly as you type it.
   Level: id, place, name, keys (editor buttons), teach (lessons), wrong ([bad, good, why]), q (questions).
   Never change an id after students have started: saved progress uses it.
   Question types (t):
     mcq      o: options, the FIRST one is correct    c: code to show
     predict  c: a program, o: options, the first is its real output
     fill     c: code with ___ blanks, a: answers (use a list for a blank with several right answers)
     order    b: lines in the right order, x: extra wrong lines, alt: other accepted results
     bug      l: lines, a: number of the wrong line (from 0), f: the fixed line
     code     kind: complete | write | debug | logic, s: starting code, g: solution, h: hint,
              tests: [[input, expected output], ...], need: [[pattern the code must contain, message], ...] */
{
const wrap = (s, inc) => (inc || '#include <stdio.h>') + '\n\nint main() {\n' + s.split('\n').map(x => x ? '    ' + x : x).join('\n') + '\n    return 0;\n}';
const P = s => wrap(s.raw[0]);
const EMPTY = '#include <stdio.h>\n\nint main() {\n    \n    return 0;\n}';
const useFor = [/\bfor\b/, ['Use a for loop here.', 'এখানে for লুপ ব্যবহার করো।']];
const useWhile = [/^(?![\s\S]*\bdo\b)[\s\S]*\bwhile\b/, ['Use a while loop here.', 'এখানে while লুপ ব্যবহার করো।']];
const useDo = [/\bdo\b/, ['Use a do-while loop here.', 'এখানে do-while লুপ ব্যবহার করো।']];
const useIf = [/\bif\b/, ['Use an if statement here.', 'এখানে if ব্যবহার করো।']];
const useLoop = [/\b(for|while)\b/, ['Use a loop here.', 'এখানে লুপ ব্যবহার করো।']];
const TEN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const useScanf = [/\bscanf\b/, ['Read the value with scanf().', 'scanf() দিয়ে মান ইনপুট নাও।']];

registerModule({
id:'c', name:['C Programming Adventure', 'C প্রোগ্রামিং অ্যাডভেঞ্চার'], kind:'c', locked:true,
about:['Drive a CNG through a city of code. Start from zero and write real C programs, up to the for, while and do-while loops.', 'কোডের শহরে CNG চালাও। একদম শূন্য থেকে শুরু করে for, while ও do-while লুপ পর্যন্ত আসল C প্রোগ্রাম লেখো।'],
notes:[
['#include <stdio.h>', ['Needed for printf() and scanf()', 'printf() ও scanf()-এর জন্য লাগে']],
['int main() { }', ['The program starts here', 'প্রোগ্রাম এখান থেকে শুরু']],
['%d', ['Whole number (int)', 'পূর্ণসংখ্যা (int)']],
['%f', ['Decimal number (float)', 'দশমিক সংখ্যা (float)']],
['%lf', ['Decimal number (double) in scanf()', 'scanf()-এ দশমিক সংখ্যা (double)']],
['%c', ['One character (char)', 'একটি ক্যারেক্টার (char)']],
['+ - * / %', ['Arithmetic; % is the remainder', 'গাণিতিক; % হলো ভাগশেষ']],
['== != < > <= >=', ['Comparison', 'তুলনা']],
['&& || !', ['and, or, not', 'এবং, অথবা, না']],
['if (…) { } else { }', ['Choose one path', 'একটি পথ বেছে নেয়']],
['for (i = 1; i <= 5; i++)', ['Start; condition; change', 'শুরু; শর্ত; পরিবর্তন']],
['while (…) { }', ['Repeat while true', 'সত্য থাকা পর্যন্ত চলে']],
['sum = 0;  sum += i;', ['Add up a series in a loop', 'লুপে ধারার যোগফল']],
['do { } while (…);', ['Runs once, then checks', 'একবার চলে, তারপর শর্ত দেখে']]
],
chapters:[

/* ------------------------------------------------------------------ 1 */
{id:'intro', place:['Compiler City', 'কম্পাইলার সিটি'], name:['Introduction to C', 'C-এর পরিচয়'],
keys:['#include <stdio.h>\n', 'int main() {\n    |\n    return 0;\n}', 'printf("|");', 'return 0;'],
teach:[
{h:['What is a program?', 'প্রোগ্রাম কী?'], p:['A program is a list of instructions for a computer. A programming language is the language we write those instructions in. C is one of the most famous. Dennis Ritchie made it at Bell Labs in 1972. The computer follows your instructions from top to bottom, exactly as you write them.', 'প্রোগ্রাম হলো কম্পিউটারের জন্য নির্দেশের তালিকা। যে ভাষায় এই নির্দেশ লিখি, তা প্রোগ্রামিং ভাষা। C তার মধ্যে অন্যতম বিখ্যাত। ১৯৭২ সালে বেল ল্যাবসে ডেনিস রিচি এটি তৈরি করেন। কম্পিউটার তোমার নির্দেশ উপর থেকে নিচে, ঠিক যেমন লেখা তেমনই মেনে চলে।'], syn:'', eg:P`printf("Hello Bangladesh");`},
{h:['The compiler', 'কম্পাইলার'], p:['A computer understands only machine code, which is made of 0 and 1. A compiler translates your whole C program into machine code. If you break a rule of C, the compiler stops and shows an error with a line number. Errors are normal. Every programmer sees them daily.', 'কম্পিউটার শুধু মেশিন কোড বোঝে, যা 0 আর 1 দিয়ে তৈরি। কম্পাইলার তোমার পুরো C প্রোগ্রামকে মেশিন কোডে অনুবাদ করে। C-এর নিয়ম ভাঙলে কম্পাইলার থেমে লাইন নম্বরসহ এরর দেখায়। এরর আসা স্বাভাবিক। সব প্রোগ্রামার প্রতিদিন এরর দেখে।'], syn:'program.c  →  compiler  →  machine code  →  output', eg:''},
{h:['The structure of a C program', 'C প্রোগ্রামের কাঠামো'], p:['Almost every small C program has this shape. The first line brings in a header file. Then comes main(), and the instructions go between { and }. return 0; tells the computer that the program ended well.', 'প্রায় সব ছোট C প্রোগ্রামের গঠন এমন। প্রথম লাইনে হেডার ফাইল যুক্ত হয়। তারপর main(), আর নির্দেশগুলো থাকে { ও }-এর মাঝে। return 0; কম্পিউটারকে জানায় যে প্রোগ্রাম ঠিকমতো শেষ হয়েছে।'], syn:'#include <stdio.h>\n\nint main() {\n    instructions;\n    return 0;\n}', eg:P`printf("My first program");`},
{h:['Header files', 'হেডার ফাইল'], p:['A header file tells C about ready-made functions. stdio.h means standard input output. You need it to use printf() and scanf(). An #include line starts with # and has no semicolon.', 'হেডার ফাইল C-কে তৈরি ফাংশনের খবর দেয়। stdio.h মানে standard input output। printf() ও scanf() ব্যবহার করতে এটি লাগে। #include লাইন # দিয়ে শুরু হয় এবং শেষে সেমিকোলন থাকে না।'], syn:'#include <stdio.h>', eg:P`printf("stdio.h makes this work");`},
{h:['main() and braces', 'main() ও ব্রেস'], p:['Every program starts running from main(). The opening brace { begins its body and the closing brace } ends it. Each { must have its own }.', 'সব প্রোগ্রাম main() থেকে চলা শুরু করে। { দিয়ে এর ভেতরের অংশ শুরু, } দিয়ে শেষ। প্রতিটি {-এর একটি করে } থাকতে হবে।'], syn:'int main() {\n    ...\n}', eg:P`printf("I am inside main()");`},
{h:['Statements and semicolons', 'স্টেটমেন্ট ও সেমিকোলন'], p:['One instruction is called a statement. A statement ends with a semicolon ; just as a sentence ends with a full stop. C is case-sensitive, so printf and Printf are different.', 'একটি নির্দেশকে স্টেটমেন্ট বলে। বাক্যের শেষে যেমন দাঁড়ি, স্টেটমেন্টের শেষে তেমন সেমিকোলন ; বসে। C-তে ছোট-বড় হাতের অক্ষর আলাদা, তাই printf আর Printf এক নয়।'], syn:'printf("Hi");', eg:P`printf("One. ");
printf("Two. ");
printf("Three.");`}
],
wrong:[
['printf("Hi")', 'printf("Hi");', ['The semicolon at the end is missing.', 'শেষে সেমিকোলন নেই।']],
['Int Main()', 'int main()', ['C keywords and main are written in small letters.', 'C-এর কিওয়ার্ড ও main ছোট হাতের অক্ষরে লিখতে হয়।']],
['include <stdio.h>', '#include <stdio.h>', ['The # is missing.', 'শুরুতে # নেই।']]
],
q:[
{id:'what', t:'mcq', q:['What is C?', 'C কী?'], o:[['A programming language', 'একটি প্রোগ্রামিং ভাষা'], ['A web browser', 'একটি ওয়েব ব্রাউজার'], ['A kind of computer', 'এক ধরনের কম্পিউটার'], ['A header file', 'একটি হেডার ফাইল']], e:['We use it to write instructions for a computer.', 'এটি দিয়ে কম্পিউটারের জন্য নির্দেশ লেখা হয়।']},
{id:'compiler', t:'mcq', q:['What does a compiler do?', 'কম্পাইলারের কাজ কী?'], o:[['Translates C code into machine code', 'C কোডকে মেশিন কোডে অনুবাদ করে'], ['Draws pictures on the screen', 'স্ক্রিনে ছবি আঁকে'], ['Writes the program for you', 'তোমার হয়ে প্রোগ্রাম লেখে'], ['Connects to the internet', 'ইন্টারনেটে যুক্ত করে']], e:['It also reports errors with line numbers.', 'এটি লাইন নম্বরসহ এররও জানায়।']},
{id:'start', t:'mcq', q:['Where does a C program start running?', 'C প্রোগ্রাম কোথা থেকে চলা শুরু করে?'], o:['main()', 'printf()', '#include', 'return 0;'], e:['However long the program is, it starts from main().', 'প্রোগ্রাম যত বড়ই হোক, main() থেকেই শুরু হয়।']},
{id:'header', t:'fill', q:['Bring in the header file for printf().', 'printf()-এর জন্য হেডার ফাইল যুক্ত করো।'], c:'#include <___>\n\nint main() {\n    printf("Hi");\n    return 0;\n}', a:['stdio.h'], e:['stdio.h means standard input output.', 'stdio.h মানে standard input output।']},
{id:'order', t:'order', q:['Put the program in order.', 'প্রোগ্রামটি সাজাও।'], b:['#include <stdio.h>', 'int main() {', '    printf("Hello");', '    return 0;', '}'], e:['Header, main, instruction, return, closing brace.', 'হেডার, main, নির্দেশ, return, শেষ ব্রেস।']},
{id:'semi', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['#include <stdio.h>', 'int main() {', '    printf("Hello")', '    return 0;', '}'], a:2, f:'    printf("Hello");', e:['The statement has no semicolon.', 'স্টেটমেন্টের শেষে সেমিকোলন নেই।']},
{id:'nosemi', t:'mcq', q:['Which line does NOT need a semicolon?', 'কোন লাইনে সেমিকোলন লাগে না?'], o:['#include <stdio.h>', 'printf("Hi")', 'return 0', 'printf("Bye")'], e:['#include is not a statement.', '#include কোনো স্টেটমেন্ট নয়।']},
{id:'brace', t:'fill', q:['Complete the braces of main().', 'main()-এর ব্রেস সম্পূর্ণ করো।'], c:'#include <stdio.h>\n\nint main() ___\n    printf("Hello");\n    return 0;\n___', a:['{', '}'], e:['Every { needs a }.', 'প্রতিটি {-এর একটি } লাগে।']},
{id:'case', t:'code', kind:'debug', q:['This program has two mistakes. Fix them so that it prints Hello.', 'প্রোগ্রামটিতে দুটি ভুল আছে। ঠিক করো, যেন Hello প্রিন্ট হয়।'], s:'#include <stdio.h>\n\nint main() {\n    Printf("Hello")\n    return 0;\n}', g:P`printf("Hello");`, tests:[['', 'Hello']], h:['Look at the capital letter, then at the end of the same line.', 'বড় হাতের অক্ষরটি দেখো, তারপর ওই লাইনের শেষটা দেখো।'], e:['printf is all small letters, and the statement needs a semicolon.', 'printf পুরোটা ছোট হাতের, আর স্টেটমেন্টের শেষে সেমিকোলন লাগে।']},
{id:'first', t:'code', kind:'write', q:['Write a program that prints Bangladesh.', 'এমন প্রোগ্রাম লেখো যা Bangladesh প্রিন্ট করে।'], s:EMPTY, g:P`printf("Bangladesh");`, tests:[['', 'Bangladesh']], h:['Put one printf() line inside main(). The text goes in double quotes.', 'main()-এর ভেতরে একটি printf() লাইন লেখো। লেখাটি ডাবল কোটে থাকবে।'], e:['You have written your first C program.', 'তুমি তোমার প্রথম C প্রোগ্রাম লিখে ফেলেছ।']}
]},

/* ------------------------------------------------------------------ 2 */
{id:'printf', place:['Printf Street', 'প্রিন্টএফ স্ট্রিট'], name:['Output with printf()', 'printf() দিয়ে আউটপুট'],
keys:['printf("|");', 'return 0;', 'int main() {\n    |\n    return 0;\n}'],
teach:[
{h:['Printing text', 'লেখা প্রিন্ট করা'], p:['printf() shows output on the screen. Whatever you write between the double quotes appears exactly as it is.', 'printf() স্ক্রিনে আউটপুট দেখায়। ডাবল কোটের ভেতরে যা লেখো, হুবহু তাই দেখা যায়।'], syn:'printf("text");', eg:P`printf("Welcome to Dhaka");`},
{h:['Several printf() lines', 'একাধিক printf()'], p:['The lines run from top to bottom. The next printf() continues right after the last one, on the same line. If you want a space between them, write the space inside the quotes.', 'লাইনগুলো উপর থেকে নিচে চলে। পরের printf() আগেরটির ঠিক পরে, একই লাইনে শুরু হয়। মাঝে ফাঁকা চাইলে কোটের ভেতরেই ফাঁকা রাখো।'], syn:'printf("Dhaka ");\nprintf("Sylhet");', eg:P`printf("Dhaka");
printf("Sylhet ");
printf("Khulna");`},
{h:['Numbers inside quotes are text', 'কোটের ভেতরের সংখ্যাও লেখা'], p:['C does not calculate anything inside quotes. printf("5 + 3"); prints 5 + 3, not 8. In the next level you will learn to print the value of a number.', 'কোটের ভেতরে C কোনো হিসাব করে না। printf("5 + 3"); লিখলে 5 + 3-ই প্রিন্ট হয়, 8 নয়। সংখ্যার মান প্রিন্ট করা পরের লেভেলে শিখবে।'], syn:'printf("5 + 3");   prints 5 + 3', eg:P`printf("5 + 3");
printf(" is a sum");`}
],
wrong:[
['printf(Hello);', 'printf("Hello");', ['Text must be in double quotes.', 'লেখা ডাবল কোটের ভেতরে থাকতে হবে।']],
["printf('Hello');", 'printf("Hello");', ['Text needs double quotes, not single quotes.', 'লেখায় সিঙ্গেল নয়, ডাবল কোট লাগে।']],
['print("Hello");', 'printf("Hello");', ['The name is printf, with an f.', 'নামটি printf, শেষে f আছে।']]
],
q:[
{id:'same', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`printf("Tea");
printf("Milk");`, o:['TeaMilk', 'Tea Milk', 'Tea, Milk', 'MilkTea'], e:['There is no space inside the quotes, so the words join.', 'কোটের ভেতরে ফাঁকা নেই, তাই শব্দ দুটি জোড়া লাগে।']},
{id:'name', t:'fill', q:['Print Good morning.', 'Good morning প্রিন্ট করো।'], c:'___("Good morning")___', a:['printf', ';'], e:['printf, brackets, quotes, semicolon.', 'printf, বন্ধনী, কোট, সেমিকোলন।']},
{id:'space', t:'mcq', q:['Which line prints Dhaka with a space after it?', 'কোন লাইনটি Dhaka-এর পরে একটি ফাঁকাসহ প্রিন্ট করে?'], o:['printf("Dhaka ");', 'printf ("Dhaka");', 'printf("Dhaka") ;', 'printf( "Dhaka" );'], e:['Only a space inside the quotes is printed.', 'শুধু কোটের ভেতরের ফাঁকাই প্রিন্ট হয়।']},
{id:'textnum', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`printf("10 + 20");`, o:['10 + 20', '30', '1020', '10 20'], e:['Everything in quotes is text, so nothing is added.', 'কোটের ভেতরের সব লেখা, তাই যোগ হয় না।']},
{id:'quote', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['#include <stdio.h>', 'int main() {', '    printf("Good morning ");', '    printf("Good night);', '    return 0;', '}'], a:3, f:'    printf("Good night");', e:['The closing double quote is missing.', 'শেষের ডাবল কোটটি নেই।']},
{id:'order2', t:'order', q:['Arrange the program so that it prints: Name: Rafi', 'প্রোগ্রামটি সাজাও, যেন প্রিন্ট হয়: Name: Rafi'], b:['#include <stdio.h>', 'int main() {', '    printf("Name: ");', '    printf("Rafi");', '    return 0;', '}'], e:['Instructions run from top to bottom.', 'নির্দেশ উপর থেকে নিচে চলে।']},
{id:'fix2', t:'code', kind:'debug', q:['Fix the program so that it prints Hello Dhaka', 'প্রোগ্রামটি ঠিক করো, যেন Hello Dhaka প্রিন্ট হয়।'], s:P`printf("Hello ")
printf(Dhaka);`, g:P`printf("Hello ");
printf("Dhaka");`, tests:[['', 'Hello Dhaka']], h:['One line needs a semicolon. The other needs quotes.', 'এক লাইনে সেমিকোলন নেই, অন্যটিতে কোট নেই।'], e:['Text needs quotes, and every statement needs a semicolon.', 'লেখায় কোট লাগে, আর প্রতিটি স্টেটমেন্টে সেমিকোলন।']},
{id:'love', t:'code', kind:'write', q:['Print exactly: I love Bangladesh', 'হুবহু প্রিন্ট করো: I love Bangladesh'], s:EMPTY, g:P`printf("I love Bangladesh");`, tests:[['', 'I love Bangladesh']], h:['One printf() line is enough.', 'একটি printf() লাইনই যথেষ্ট।'], e:['Spaces inside the quotes are printed too.', 'কোটের ভেতরের ফাঁকাও প্রিন্ট হয়।']},
{id:'two', t:'code', kind:'write', q:['Use two printf() lines to print: Dhaka is the capital', 'দুটি printf() লাইন দিয়ে প্রিন্ট করো: Dhaka is the capital'], s:EMPTY, g:P`printf("Dhaka is ");
printf("the capital");`, tests:[['', 'Dhaka is the capital']], need:[[/printf[\s\S]*printf/, ['Use two printf() lines.', 'দুটি printf() লাইন ব্যবহার করো।']]], h:['Keep a space at the end of the first text.', 'প্রথম লেখার শেষে একটি ফাঁকা রাখো।'], e:['The second printf() carries on from the first.', 'দ্বিতীয় printf() প্রথমটির পর থেকেই চলে।']}
]},

/* ------------------------------------------------------------------ 3 */
{id:'scanf', place:['Scanf Station', 'স্ক্যানএফ স্টেশন'], name:['Input with scanf()', 'scanf() দিয়ে ইনপুট'],
keys:['scanf("%d", &|);', 'scanf("%f", &|);', 'scanf(" %c", &|);', 'printf("|");', 'int |;', 'float |;', '&'],
teach:[
{h:['A box for a number', 'সংখ্যা রাখার বাক্স'], p:['A program needs a place to keep a number. int a; makes a box named a that can hold a whole number. This box is called a variable. To show its value, put %d inside the quotes and the name after a comma. The value of a takes the place of %d.', 'সংখ্যা রাখার জন্য প্রোগ্রামের একটি জায়গা চাই। int a; লিখলে a নামে একটি বাক্স তৈরি হয়, যাতে একটি পূর্ণসংখ্যা থাকে। এই বাক্সকে ভেরিয়েবল বলে। মান দেখাতে কোটের ভেতরে %d আর কমার পরে নামটি লেখো। %d-এর জায়গায় a-এর মান বসে।'], syn:'int a;\nprintf("%d", a);', eg:P`int a;
a = 7;
printf("a = %d", a);`},
{h:['Reading a whole number', 'পূর্ণসংখ্যা ইনপুট'], p:['scanf() waits for the user to type something and stores it in a variable. Here the input box below the code works as the keyboard. Change the number there and run again.', 'scanf() ব্যবহারকারীর লেখার জন্য অপেক্ষা করে এবং তা ভেরিয়েবলে রাখে। এখানে কোডের নিচের ইনপুট বক্সটি কিবোর্ডের কাজ করে। সেখানে সংখ্যা বদলে আবার চালাও।'], syn:'scanf("%d", &a);', eg:P`int age;
scanf("%d", &age);
printf("You are %d years old", age);`, in:'17'},
{h:['Why the & sign?', '& চিহ্ন কেন?'], p:['& means "address of". scanf() has to know where the box is, so that it can put the value inside. printf() only looks at the value, so it does not need &. Forgetting & is the most common beginner mistake.', '& মানে "ঠিকানা"। বাক্সে মান রাখতে হলে scanf()-কে জানতে হয় বাক্সটি কোথায়। printf() শুধু মান দেখে, তাই তার & লাগে না। & ভুলে যাওয়াই নতুনদের সবচেয়ে সাধারণ ভুল।'], syn:'scanf("%d", &a);   needs &\nprintf("%d", a);   no &', eg:P`int a;
scanf("%d", &a);
printf("%d", a);`, in:'25'},
{h:['Reading decimals and characters', 'দশমিক ও ক্যারেক্টার ইনপুট'], p:['A float variable holds a decimal number and is read with %f. A char variable holds one character and is read with %c. Put a space before %c, as in " %c", so that it skips any Enter or space typed before it.', 'float ভেরিয়েবলে দশমিক সংখ্যা থাকে, পড়তে %f লাগে। char ভেরিয়েবলে একটি ক্যারেক্টার থাকে, পড়তে %c লাগে। %c-এর আগে একটি স্পেস দাও, যেমন " %c", তাহলে আগের Enter বা স্পেস বাদ যাবে।'], syn:'float f;  scanf("%f", &f);\nchar c;   scanf(" %c", &c);', eg:P`float gpa;
char group;
scanf("%f", &gpa);
scanf(" %c", &group);
printf("GPA %f, group %c", gpa, group);`, in:'4.5 S'},
{h:['Format specifiers', 'ফরম্যাট স্পেসিফায়ার'], p:['The specifier must match the type of the variable: %d for int, %f for float, %c for char, %lf for double. One scanf() can read two values. Type them with a space or Enter between them.', 'স্পেসিফায়ার ভেরিয়েবলের টাইপের সাথে মিলতে হবে: int-এ %d, float-এ %f, char-এ %c, double-এ %lf। একটি scanf() দুটি মানও পড়তে পারে। মাঝে স্পেস বা Enter দিয়ে লেখো।'], syn:'scanf("%d %d", &a, &b);', eg:P`int a, b;
scanf("%d %d", &a, &b);
printf("Sum = %d", a + b);`, in:'12 30'}
],
wrong:[
['scanf("%d", a);', 'scanf("%d", &a);', ['The & is missing.', '& নেই।']],
['scanf("Enter: %d", &a);', 'printf("Enter: ");\nscanf("%d", &a);', ['scanf() does not show messages. Use printf() first.', 'scanf() বার্তা দেখায় না। আগে printf() দাও।']],
['float f;\nscanf("%d", &f);', 'float f;\nscanf("%f", &f);', ['A float is read with %f.', 'float পড়তে %f লাগে।']]
],
q:[
{id:'job', t:'mcq', q:['What does scanf() do?', 'scanf()-এর কাজ কী?'], o:[['Takes input from the user', 'ব্যবহারকারীর কাছ থেকে ইনপুট নেয়'], ['Shows output on the screen', 'স্ক্রিনে আউটপুট দেখায়'], ['Ends the program', 'প্রোগ্রাম শেষ করে'], ['Scans the computer for viruses', 'কম্পিউটারে ভাইরাস খোঁজে']], e:['printf() is for output and scanf() is for input.', 'আউটপুটের জন্য printf(), ইনপুটের জন্য scanf()।']},
{id:'amp', t:'fill', q:['Read a whole number into a.', 'a-তে একটি পূর্ণসংখ্যা ইনপুট নাও।'], c:'int a;\nscanf("___", ___a);', a:[['%d', '%i'], '&'], e:['%d for int, and & gives the address of a.', 'int-এর জন্য %d, আর & দেয় a-এর ঠিকানা।']},
{id:'means', t:'mcq', c:'scanf("%d", &a);', q:['What does & mean here?', 'এখানে & মানে কী?'], o:[['The address of a', 'a-এর ঠিকানা'], ['The value of a', 'a-এর মান'], ['a and something else', 'a এবং অন্য কিছু'], ['a is a decimal number', 'a একটি দশমিক সংখ্যা']], e:['scanf() stores the value at that address.', 'scanf() ওই ঠিকানায় মান রাখে।']},
{id:'float', t:'fill', q:['Read a decimal number into price.', 'price-এ একটি দশমিক সংখ্যা ইনপুট নাও।'], c:'float price;\nscanf("___", &price);', a:['%f'], e:['float uses %f.', 'float-এ %f লাগে।']},
{id:'bug', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['int main() {', '    int roll;', '    scanf("%d", roll);', '    printf("%d", roll);', '    return 0;', '}'], a:2, f:'    scanf("%d", &roll);', e:['scanf() needs &roll. printf() does not.', 'scanf()-এ &roll লাগে। printf()-এ লাগে না।']},
{id:'pred', t:'predict', q:['The user types 4 and 6. What is printed?', 'ব্যবহারকারী 4 ও 6 লিখল। কী প্রিন্ট হবে?'], c:P`int a, b;
scanf("%d %d", &a, &b);
printf("%d", a * b);`, in:'4 6', o:['24', '10', '46', '4 6'], e:['a is 4 and b is 6, so a * b is 24.', 'a হলো 4, b হলো 6, তাই a * b = 24।']},
{id:'match', t:'mcq', q:['Which pair is correct?', 'কোন জোড়াটি সঠিক?'], o:[['char with %c', 'char-এর সাথে %c'], ['int with %f', 'int-এর সাথে %f'], ['float with %d', 'float-এর সাথে %d'], ['char with %d in scanf()', 'scanf()-এ char-এর সাথে %d']], e:['int %d, float %f, char %c.', 'int %d, float %f, char %c।']},
{id:'complete', t:'code', kind:'complete', q:['Complete the program. It reads a number and prints double that number.', 'প্রোগ্রামটি সম্পূর্ণ করো। এটি একটি সংখ্যা পড়ে তার দ্বিগুণ প্রিন্ট করবে।'], s:P`int n;
/* read n here */

printf("%d", n * 2);`, g:P`int n;
scanf("%d", &n);

printf("%d", n * 2);`, tests:[['5', '10'], ['21', '42'], ['-3', '-6']], need:[useScanf], h:['Use scanf() with %d and &n.', 'scanf()-এ %d ও &n ব্যবহার করো।'], e:['scanf() fills n, then printf() uses it.', 'scanf() n-এ মান রাখে, তারপর printf() ব্যবহার করে।']},
{id:'debug', t:'code', kind:'debug', q:['Fix the program. It should read a decimal number and print it.', 'প্রোগ্রামটি ঠিক করো। এটি একটি দশমিক সংখ্যা পড়ে সেটি প্রিন্ট করবে।'], s:P`float t;
scanf("%d", t);
printf("%f", t);`, g:P`float t;
scanf("%f", &t);
printf("%f", t);`, tests:[['36.5', '36.500000'], ['98.25', '98.250000']], h:['The scanf() line has two mistakes: the specifier and a missing sign.', 'scanf() লাইনে দুটি ভুল: স্পেসিফায়ার আর একটি বাদ পড়া চিহ্ন।'], e:['float needs %f, and scanf() needs &. %f shows six digits after the point.', 'float-এ %f লাগে, আর scanf()-এ & লাগে। %f দশমিকের পরে ছয় ঘর দেখায়।']},
{id:'echo', t:'code', kind:'write', q:['Read one character and print it twice, side by side. For input A print AA.', 'একটি ক্যারেক্টার পড়ে পাশাপাশি দুবার প্রিন্ট করো। ইনপুট A হলে প্রিন্ট হবে AA।'], s:EMPTY, g:P`char c;
scanf(" %c", &c);
printf("%c%c", c, c);`, tests:[['A', 'AA'], ['z', 'zz'], ['7', '77']], need:[useScanf], h:['Declare char c; then read it with %c and print it with "%c%c".', 'char c; লেখো, %c দিয়ে পড়ো, তারপর "%c%c" দিয়ে প্রিন্ট করো।'], e:['Two %c need two values, so c is written twice.', 'দুটি %c-এর জন্য দুটি মান লাগে, তাই c দুবার লেখা।']},
{id:'add', t:'code', kind:'write', q:['Read two whole numbers and print their sum.', 'দুটি পূর্ণসংখ্যা পড়ে তাদের যোগফল প্রিন্ট করো।'], s:EMPTY, g:P`int a, b;
scanf("%d %d", &a, &b);
printf("%d", a + b);`, tests:[['5 3', '8'], ['100 250', '350'], ['-4 4', '0']], need:[useScanf], h:['Declare int a, b; read both with one scanf(), then print a + b.', 'int a, b; লেখো, একটি scanf() দিয়ে দুটি পড়ো, তারপর a + b প্রিন্ট করো।'], e:['Input, then calculation, then output. Most programs have this shape.', 'ইনপুট, হিসাব, আউটপুট। বেশিরভাগ প্রোগ্রামের গঠন এমন।']}
]},

/* ------------------------------------------------------------------ 4 */
{id:'vars', place:['Variable Village', 'ভেরিয়েবল ভিলেজ'], name:['Variables', 'ভেরিয়েবল'],
keys:['int | = 0;', 'float |;', 'double |;', 'char | = \'A\';', 'const ', 'printf("|");', 'scanf("%d", &|);'],
teach:[
{h:['What is a variable?', 'ভেরিয়েবল কী?'], p:['A variable is a named box in the computer\'s memory. It has a type, a name and a value. The value can change while the program runs. Giving a new value removes the old one.', 'ভেরিয়েবল হলো কম্পিউটারের মেমোরিতে নাম দেওয়া একটি বাক্স। এর একটি টাইপ, একটি নাম ও একটি মান থাকে। প্রোগ্রাম চলার সময় মান বদলাতে পারে। নতুন মান দিলে পুরোনোটি মুছে যায়।'], syn:'type name = value;', eg:P`int marks = 70;
printf("%d ", marks);
marks = 85;
printf("%d ", marks);`},
{h:['Declaration and initialization', 'ডিক্লেয়ারেশন ও ইনিশিয়ালাইজেশন'], p:['Declaration makes the box: int a;. Initialization puts in the first value: int a = 5;. A variable with no value holds garbage, so always give it a value before you use it. In C, = means "store the right side in the left side".', 'ডিক্লেয়ারেশন বাক্সটি তৈরি করে: int a;। ইনিশিয়ালাইজেশন প্রথম মানটি রাখে: int a = 5;। মান না দিলে ভেরিয়েবলে এলোমেলো (গার্বেজ) মান থাকে, তাই ব্যবহারের আগে মান দাও। C-তে = মানে "ডান পাশের মান বাম পাশে রাখো"।'], syn:'int a;        declaration\nint b = 5;    declaration + initialization\nint x, y, z;  three at once', eg:P`int a;
int b = 5;
a = 10;
printf("%d %d", a, b);`},
{h:['Rules for names', 'নামের নিয়ম'], p:['A name can have letters, digits and underscore _. It cannot start with a digit, have a space, or be a keyword such as int or for. Capital and small letters are different, so Sum and sum are two variables.', 'নামে অক্ষর, সংখ্যা ও আন্ডারস্কোর _ থাকতে পারে। সংখ্যা দিয়ে শুরু করা যায় না, ফাঁকা রাখা যায় না, আর int বা for-এর মতো কিওয়ার্ড হতে পারে না। ছোট-বড় অক্ষর আলাদা, তাই Sum আর sum দুটি ভেরিয়েবল।'], syn:'OK:  age  total_marks  roll2\nNo:  2roll  total marks  int', eg:P`int total_marks = 450;
int roll2 = 14;
printf("%d %d", total_marks, roll2);`},
{h:['int and float', 'int ও float'], p:['int keeps whole numbers and takes 4 bytes on modern compilers. float keeps decimal numbers, also in 4 bytes, and is accurate to about 6 digits. If you store 5.9 in an int, only 5 stays.', 'int পূর্ণসংখ্যা রাখে, আধুনিক কম্পাইলারে ৪ বাইট জায়গা নেয়। float দশমিক সংখ্যা রাখে, এটিও ৪ বাইট, প্রায় ৬ ঘর পর্যন্ত সঠিক। int-এ 5.9 রাখলে শুধু 5 থাকে।'], syn:'int age = 17;\nfloat gpa = 4.75;', eg:P`int a = 5.9;
float b = 5.9;
printf("%d ", a);
printf("%f ", b);`},
{h:['char and double', 'char ও double'], p:['char keeps one character in single quotes and takes 1 byte. Inside, it is a number: the ASCII code. \'A\' is 65. double keeps decimal numbers in 8 bytes with about 15 digits, so it is more accurate than float.', 'char সিঙ্গেল কোটে একটি ক্যারেক্টার রাখে, ১ বাইট নেয়। ভেতরে এটি আসলে একটি সংখ্যা: ASCII কোড। \'A\' হলো 65। double দশমিক সংখ্যা ৮ বাইটে প্রায় ১৫ ঘর পর্যন্ত রাখে, তাই float-এর চেয়ে বেশি সঠিক।'], syn:'char grade = \'A\';\ndouble pi = 3.14159265;', eg:P`char grade = 'A';
double pi = 3.14159265;
printf("%c %d ", grade, grade);
printf("%f", pi);`},
{h:['Constants', 'ধ্রুবক'], p:['A constant is a value that never changes. Write const before the type, or use #define at the top. If you try to change it later, the compiler gives an error.', 'ধ্রুবক হলো যে মান কখনো বদলায় না। টাইপের আগে const লেখো, অথবা উপরে #define ব্যবহার করো। পরে বদলাতে গেলে কম্পাইলার এরর দেয়।'], syn:'const float PI = 3.1416;\n#define MAX 100', eg:'#include <stdio.h>\n#define MAX 100\n\nint main() {\n    const float PI = 3.1416;\n    printf("%f %d", PI, MAX);\n    return 0;\n}'}
],
wrong:[
['int 2nd = 5;', 'int second = 5;', ['A name cannot start with a digit.', 'নাম সংখ্যা দিয়ে শুরু হতে পারে না।']],
['char c = "A";', "char c = 'A';", ['One character needs single quotes.', 'একটি ক্যারেক্টারে সিঙ্গেল কোট লাগে।']],
['a = 5;', 'int a = 5;', ['Declare a variable with its type before using it.', 'ব্যবহারের আগে টাইপসহ ভেরিয়েবল ডিক্লেয়ার করো।']]
],
q:[
{id:'what', t:'mcq', q:['What is a variable?', 'ভেরিয়েবল কী?'], o:[['A named place in memory that holds a value', 'মেমোরিতে নাম দেওয়া জায়গা, যেখানে মান থাকে'], ['A number that never changes', 'যে সংখ্যা কখনো বদলায় না'], ['A line that ends the program', 'যে লাইন প্রোগ্রাম শেষ করে'], ['A kind of header file', 'এক ধরনের হেডার ফাইল']], e:['Its value can change, which is why it is called a variable.', 'এর মান বদলাতে পারে, তাই নাম ভেরিয়েবল।']},
{id:'name', t:'mcq', q:['Which variable name is valid?', 'কোন ভেরিয়েবলের নামটি সঠিক?'], o:['total_marks', '2marks', 'total marks', 'float'], e:['No digit first, no space, no keyword.', 'শুরুতে সংখ্যা নয়, ফাঁকা নয়, কিওয়ার্ড নয়।']},
{id:'types', t:'fill', q:['Write the type of each variable.', 'প্রতিটি ভেরিয়েবলের টাইপ লেখো।'], c:"___ roll = 25;\n___ grade = 'A';\n___ gpa = 4.5;", a:['int', 'char', ['float', 'double']], e:['Whole number, one character, decimal number.', 'পূর্ণসংখ্যা, একটি ক্যারেক্টার, দশমিক সংখ্যা।']},
{id:'change', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int x = 5;
x = 9;
x = x + 1;
printf("%d", x);`, o:['10', '5', '9', '6'], e:['x becomes 9, then 9 + 1 = 10 is stored back in x.', 'x হলো 9, তারপর 9 + 1 = 10 আবার x-এ রাখা হয়।']},
{id:'trunc', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int a = 7.9;
printf("%d", a);`, o:['7', '8', '7.9', '7.900000'], e:['int drops the decimal part. It does not round.', 'int দশমিক অংশ ফেলে দেয়। রাউন্ড করে না।']},
{id:'ascii', t:'predict', q:["The ASCII code of 'A' is 65. What is printed?", "'A'-এর ASCII কোড 65। কী প্রিন্ট হবে?"], c:P`char c = 'A';
printf("%c %d", c, c);`, o:['A 65', 'A A', '65 65', '65 A'], e:['%c shows the character and %d shows its code.', '%c ক্যারেক্টার দেখায়, %d তার কোড দেখায়।']},
{id:'bug', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['int main() {', '    int a = 5;', '    int a = 10;', '    printf("%d", a);', '    return 0;', '}'], a:2, f:'    a = 10;', e:['a is already declared. Write the type only once.', 'a আগেই ডিক্লেয়ার করা আছে। টাইপ একবারই লেখো।']},
{id:'const', t:'mcq', c:'const int MAX = 50;\nMAX = 60;', q:['What happens?', 'কী হবে?'], o:[['The compiler gives an error', 'কম্পাইলার এরর দেবে'], ['MAX becomes 60', 'MAX হবে 60'], ['MAX becomes 110', 'MAX হবে 110'], ['Nothing, MAX stays 50 silently', 'কিছুই হবে না, MAX চুপচাপ 50 থাকবে']], e:['A const value cannot be changed.', 'const-এর মান বদলানো যায় না।']},
{id:'order', t:'order', q:['Declare a, give it 20, then print it.', 'a ডিক্লেয়ার করো, মান দাও 20, তারপর প্রিন্ট করো।'], b:['int main() {', '    int a;', '    a = 20;', '    printf("%d", a);', '    return 0;', '}'], e:['Declare first, give a value, then use it.', 'আগে ডিক্লেয়ার, তারপর মান, তারপর ব্যবহার।']},
{id:'swap', t:'code', kind:'complete', q:['Swap a and b using a third variable t, so that the program prints 9 4.', 'তৃতীয় ভেরিয়েবল t দিয়ে a ও b-এর মান অদলবদল করো, যেন 9 4 প্রিন্ট হয়।'], s:P`int a = 4, b = 9, t;
/* swap here */

printf("%d %d", a, b);`, g:P`int a = 4, b = 9, t;
t = a;
a = b;
b = t;

printf("%d %d", a, b);`, tests:[['', '9 4']], need:[[/\bt\s*=/, ['Store one value in t first.', 'আগে একটি মান t-তে রাখো।']]], h:['Save a in t. Then copy b into a. Then copy t into b.', 'a-এর মান t-তে রাখো। তারপর b-এর মান a-তে, শেষে t-এর মান b-তে।'], e:['Without t, the first value would be lost.', 't না থাকলে প্রথম মানটি হারিয়ে যেত।']},
{id:'area', t:'code', kind:'write', q:['Read the length and width of a rectangle (decimal numbers) and print its area.', 'একটি আয়তক্ষেত্রের দৈর্ঘ্য ও প্রস্থ (দশমিক সংখ্যা) পড়ে ক্ষেত্রফল প্রিন্ট করো।'], s:EMPTY, g:P`float l, w;
scanf("%f %f", &l, &w);
printf("%f", l * w);`, tests:[['4 5', '20.000000'], ['2.5 3', '7.500000'], ['1.5 1.5', '2.250000']], need:[useScanf], h:['Use float for both, and %f to read and to print.', 'দুটিই float, পড়তে ও প্রিন্টে %f।'], e:['Area is length times width.', 'ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ।']}
]},

/* ------------------------------------------------------------------ 5 */
{id:'ops', place:['Operator Bridge', 'অপারেটর ব্রিজ'], name:['Data types and operators', 'ডেটা টাইপ ও অপারেটর'],
keys:['int |;', 'scanf("%d", &|);', 'printf("%d", |);', '%', '==', '&&', '||', '+='],
teach:[
{h:['Arithmetic operators', 'গাণিতিক অপারেটর'], p:['+ adds, - subtracts, * multiplies and / divides. In C you must write *, so 2 * a and never 2a.', '+ যোগ, - বিয়োগ, * গুণ, / ভাগ করে। C-তে গুণের জন্য * লিখতেই হবে, তাই 2 * a, কখনো 2a নয়।'], syn:'a + b   a - b   a * b   a / b', eg:P`int a = 20, b = 6;
printf("%d ", a + b);
printf("%d ", a - b);
printf("%d ", a * b);`},
{h:['Dividing whole numbers', 'পূর্ণসংখ্যার ভাগ'], p:['When both sides are int, the answer is an int and the decimal part is lost: 7 / 2 is 3. If one side is a decimal, the answer is a decimal: 7 / 2.0 is 3.5. You can also write (float)a / b.', 'দুই পাশেই int থাকলে ফলও int হয়, দশমিক অংশ হারিয়ে যায়: 7 / 2 হলো 3। এক পাশ দশমিক হলে ফলও দশমিক: 7 / 2.0 হলো 3.5। (float)a / b-ও লেখা যায়।'], syn:'7 / 2      gives 3\n7 / 2.0    gives 3.5', eg:P`int a = 7, b = 2;
printf("%d ", a / b);
printf("%f ", a / 2.0);
printf("%f ", (float)a / b);`},
{h:['The remainder operator %', 'ভাগশেষ অপারেটর %'], p:['% gives what is left after dividing. 17 % 5 is 2. It works only with whole numbers. If n % 2 is 0, then n is even. n % 10 gives the last digit.', '% ভাগ করার পর যা বাকি থাকে তা দেয়। 17 % 5 হলো 2। এটি শুধু পূর্ণসংখ্যায় চলে। n % 2 যদি 0 হয়, n জোড়। n % 10 শেষ অঙ্কটি দেয়।'], syn:'a % b', eg:P`printf("%d ", 17 % 5);
printf("%d ", 10 % 2);
printf("%d ", 1234 % 10);`},
{h:['Relational operators', 'রিলেশনাল অপারেটর'], p:['These compare two values. The answer is 1 for true and 0 for false. Remember that == compares, while a single = stores a value.', 'এগুলো দুটি মান তুলনা করে। সত্য হলে ফল 1, মিথ্যা হলে 0। মনে রাখো, == তুলনা করে, আর একটি = মান রাখে।'], syn:'==  equal        !=  not equal\n<   less         >   greater\n<=  less or equal   >=  greater or equal', eg:P`int a = 5, b = 8;
printf("%d ", a < b);
printf("%d ", a == b);
printf("%d ", a != b);`},
{h:['Logical operators', 'লজিক্যাল অপারেটর'], p:['&& (and) is true only when both sides are true. || (or) is true when at least one side is true. ! (not) turns true into false and false into true.', '&& (এবং) সত্য হয় যখন দুই পাশই সত্য। || (অথবা) সত্য হয় যখন অন্তত এক পাশ সত্য। ! (না) সত্যকে মিথ্যা, মিথ্যাকে সত্য করে।'], syn:'a && b    a || b    !a', eg:P`int age = 16;
printf("%d ", age > 10 && age < 20);
printf("%d ", age < 10 || age > 60);
printf("%d ", !(age > 10));`},
{h:['Assignment operators', 'অ্যাসাইনমেন্ট অপারেটর'], p:['a += 5 is a short way to write a = a + 5. The same works with -=, *=, /= and %=. a++ adds 1 to a, and a-- takes 1 away.', 'a += 5 হলো a = a + 5-এর সংক্ষিপ্ত রূপ। -=, *=, /=, %= একইভাবে কাজ করে। a++ মানে a-তে 1 যোগ, a-- মানে 1 বিয়োগ।'], syn:'a += 5;   a -= 2;   a *= 3;   a++;   a--;', eg:P`int a = 10;
a += 5;
printf("%d ", a);
a *= 2;
printf("%d ", a);
a--;
printf("%d ", a);`},
{h:['Which operator goes first?', 'কোন অপারেটর আগে?'], p:['*, / and % are done before + and -. Then come comparisons, then &&, then ||. The = is done last. Operators of the same level go from left to right. Use brackets ( ) when you are unsure.', '+ ও --এর আগে *, / ও % হয়। তারপর তুলনা, তারপর &&, তারপর ||। সবশেষে =। একই স্তরের হলে বাম থেকে ডানে চলে। সন্দেহ হলে বন্ধনী ( ) দাও।'], syn:'( )   then  * / %   then  + -   then  < > ==   then  &&  ||', eg:P`printf("%d ", 2 + 3 * 4);
printf("%d ", (2 + 3) * 4);
printf("%d ", 20 / 5 * 2);`}
],
wrong:[
['avg = a + b / 2;', 'avg = (a + b) / 2;', ['Division happens first, so the sum needs brackets.', 'ভাগ আগে হয়, তাই যোগফলে বন্ধনী লাগে।']],
['float r = 5 / 2;', 'float r = 5 / 2.0;', ['5 / 2 is already 2 before it reaches r.', 'r-এ যাওয়ার আগেই 5 / 2 হয়ে যায় 2।']],
['5.5 % 2', '5 % 2', ['% works only with whole numbers.', '% শুধু পূর্ণসংখ্যায় চলে।']]
],
q:[
{id:'intdiv', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int a = 9, b = 2;
printf("%d", a / b);`, o:['4', '4.5', '5', '1'], e:['int divided by int drops the decimal part.', 'int-কে int দিয়ে ভাগ করলে দশমিক অংশ বাদ যায়।']},
{id:'mod', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`printf("%d", 23 % 7);`, o:['2', '3', '3.28', '0'], e:['7 goes into 23 three times (21), and 2 is left.', '23-এর মধ্যে 7 তিনবার যায় (21), বাকি থাকে 2।']},
{id:'prec', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`printf("%d", 10 - 2 * 3 + 1);`, o:['5', '25', '3', '32'], e:['2 * 3 = 6 first, then 10 - 6 + 1 = 5.', 'আগে 2 * 3 = 6, তারপর 10 - 6 + 1 = 5।']},
{id:'eq', t:'mcq', q:['Which operator checks whether two values are equal?', 'দুটি মান সমান কি না কোন অপারেটর দেখে?'], o:['==', '=', '!=', '=>'], e:['= stores a value, == compares.', '= মান রাখে, == তুলনা করে।']},
{id:'logic', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int a = 5, b = 0;
printf("%d %d", a && b, a || b);`, o:['0 1', '1 0', '5 0', '1 1'], e:['b is 0, which is false. && needs both, || needs one.', 'b হলো 0, অর্থাৎ মিথ্যা। &&-এ দুটিই লাগে, ||-এ একটি হলেই হয়।']},
{id:'short', t:'fill', q:['Write a = a + 10 in the short way.', 'a = a + 10 সংক্ষেপে লেখো।'], c:'a ___ 10;', a:['+='], e:['+= adds to the old value.', '+= আগের মানের সাথে যোগ করে।']},
{id:'inc', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int a = 6;
a++;
a *= 3;
a -= 1;
printf("%d", a);`, o:['20', '17', '21', '18'], e:['6, then 7, then 21, then 20.', '6, তারপর 7, তারপর 21, তারপর 20।']},
{id:'bug', t:'bug', q:['The average of a and b comes out wrong. Which line is the cause?', 'a ও b-এর গড় ভুল আসছে। কোন লাইনের জন্য?'], l:['int main() {', '    int a = 4, b = 6;', '    int avg = a + b / 2;', '    printf("%d", avg);', '    return 0;', '}'], a:2, f:'    int avg = (a + b) / 2;', e:['b / 2 is done first, giving 7. With brackets it is 5.', 'আগে b / 2 হয়, তাই আসে 7। বন্ধনী দিলে 5।']},
{id:'last', t:'code', kind:'logic', q:['Read a whole number and print its last digit. For 457 print 7.', 'একটি পূর্ণসংখ্যা পড়ে তার শেষ অঙ্ক প্রিন্ট করো। 457 হলে প্রিন্ট হবে 7।'], s:EMPTY, g:P`int n;
scanf("%d", &n);
printf("%d", n % 10);`, tests:[['457', '7'], ['90', '0'], ['3', '3']], need:[useScanf], h:['Divide by 10 and look at the remainder.', '10 দিয়ে ভাগ করে ভাগশেষ দেখো।'], e:['n % 10 is always the last digit of a positive number.', 'ধনাত্মক সংখ্যার শেষ অঙ্ক সবসময় n % 10।']},
{id:'fix', t:'code', kind:'debug', q:['It should print the average as 7.500000, but it prints 7.000000. Fix it.', 'গড় 7.500000 প্রিন্ট হওয়ার কথা, কিন্তু 7.000000 আসে। ঠিক করো।'], s:P`int a = 7, b = 8;
float avg = (a + b) / 2;
printf("%f", avg);`, g:P`int a = 7, b = 8;
float avg = (a + b) / 2.0;
printf("%f", avg);`, tests:[['', '7.500000']], h:['15 / 2 is a division of two whole numbers. Make one of them a decimal.', '15 / 2 দুটি পূর্ণসংখ্যার ভাগ। একটিকে দশমিক বানাও।'], e:['Dividing by 2.0 keeps the decimal part.', '2.0 দিয়ে ভাগ করলে দশমিক অংশ থাকে।']},
{id:'temp', t:'code', kind:'logic', q:['Read a temperature in Celsius and print it in Fahrenheit. F = C × 9 / 5 + 32', 'সেলসিয়াসে তাপমাত্রা পড়ে ফারেনহাইটে প্রিন্ট করো। F = C × 9 / 5 + 32'], s:EMPTY, g:P`float c;
scanf("%f", &c);
printf("%f", c * 9 / 5 + 32);`, tests:[['35', '95.000000'], ['0', '32.000000'], ['100', '212.000000'], ['-40', '-40.000000']], need:[useScanf], h:['Read c as a float. Write c * 9 / 5 + 32, so that c makes the whole calculation decimal.', 'c-কে float হিসেবে পড়ো। c * 9 / 5 + 32 লেখো, তাহলে পুরো হিসাব দশমিকে হবে।'], e:['If you write 9 / 5 first, it becomes 1 and the answer is wrong.', 'আগে 9 / 5 লিখলে তা 1 হয়ে যায়, উত্তর ভুল আসে।']}
]},

/* ------------------------------------------------------------------ 6 */
{id:'cond', place:['Condition Castle', 'কন্ডিশন ক্যাসেল'], name:['Conditional statements', 'শর্তমূলক স্টেটমেন্ট'],
keys:['if (|) {\n    \n}', 'else {\n    |\n}', 'else if (|) {\n    \n}', '==', '>=', '<=', '&&', '||', 'printf("|");', 'scanf("%d", &|);'],
teach:[
{h:['The if statement', 'if স্টেটমেন্ট'], p:['if lets a program decide. When the condition in ( ) is true, the code in { } runs. When it is false, that code is skipped. There is no semicolon after the condition.', 'if দিয়ে প্রোগ্রাম সিদ্ধান্ত নেয়। ( )-এর শর্ত সত্য হলে { }-এর কোড চলে। মিথ্যা হলে ওই কোড বাদ যায়। শর্তের পরে সেমিকোলন বসে না।'], syn:'if (condition) {\n    ...\n}', eg:P`int marks;
scanf("%d", &marks);
if (marks >= 80) {
    printf("A+ ");
}
printf("Done");`, in:'85'},
{h:['if and else', 'if ও else'], p:['else gives the other path. Exactly one of the two blocks runs. This program finds whether a number is even or odd.', 'else অন্য পথটি দেয়। দুটি ব্লকের ঠিক একটি চলে। এই প্রোগ্রামটি বলে সংখ্যাটি জোড় (Even) না বিজোড় (Odd)।'], syn:'if (condition) {\n    ...\n} else {\n    ...\n}', eg:P`int n;
scanf("%d", &n);
if (n % 2 == 0) {
    printf("Even");
} else {
    printf("Odd");
}`, in:'7'},
{h:['The else-if ladder', 'else-if ল্যাডার'], p:['Use else if when there are more than two choices. C checks the conditions from top to bottom, runs the first true one, and skips the rest. So the order matters.', 'দুইয়ের বেশি পথ থাকলে else if ব্যবহার করো। C উপর থেকে নিচে শর্ত দেখে, প্রথম যেটি সত্য সেটি চালায়, বাকিগুলো বাদ দেয়। তাই ক্রম গুরুত্বপূর্ণ।'], syn:'if (a) { ... }\nelse if (b) { ... }\nelse { ... }', eg:P`int n;
scanf("%d", &n);
if (n > 0) {
    printf("Positive");
} else if (n < 0) {
    printf("Negative");
} else {
    printf("Zero");
}`, in:'-4'},
{h:['Joining conditions', 'একাধিক শর্ত'], p:['Join two conditions with && (both must be true) or || (one is enough). To check whether a is between 1 and 10, write a >= 1 && a <= 10. Writing 1 <= a <= 10 does not work in C.', 'দুটি শর্ত && (দুটিই সত্য হতে হবে) বা || (একটি হলেই চলে) দিয়ে জোড়া দাও। a, 1 থেকে 10-এর মধ্যে কি না দেখতে লেখো a >= 1 && a <= 10। C-তে 1 <= a <= 10 কাজ করে না।'], syn:'if (a >= 1 && a <= 10)', eg:P`int a = 15, b = 42, c = 8;
if (a >= b && a >= c) {
    printf("%d is the largest", a);
} else if (b >= a && b >= c) {
    printf("%d is the largest", b);
} else {
    printf("%d is the largest", c);
}`},
{h:['An if inside an if', 'if-এর ভেতরে if'], p:['An if inside another if is called nested. The inner condition is checked only when the outer one is true. Indent each level so that you can see which } belongs to which if.', 'একটি if-এর ভেতরে আরেকটি if থাকলে তাকে নেস্টেড বলে। বাইরের শর্ত সত্য হলেই ভেতরেরটি দেখা হয়। প্রতিটি স্তরে একটু ডানে সরিয়ে লেখো, তাহলে কোন } কোন if-এর তা বোঝা যায়।'], syn:'if (a) {\n    if (b) {\n        ...\n    }\n}', eg:P`int marks, attendance;
scanf("%d %d", &marks, &attendance);
if (marks >= 33) {
    if (attendance >= 75) {
        printf("Promoted");
    } else {
        printf("Low attendance");
    }
} else {
    printf("Failed");
}`, in:'60 70'}
],
wrong:[
['if (a = 5)', 'if (a == 5)', ['One = stores 5 in a, and the condition is then always true.', 'একটি = দিলে a-তে 5 বসে যায়, শর্ত তখন সবসময় সত্য।']],
['if (a > 5);\n{ ... }', 'if (a > 5)\n{ ... }', ['The semicolon ends the if, so the block always runs.', 'সেমিকোলন if-কে শেষ করে দেয়, তাই ব্লকটি সবসময় চলে।']],
['else (a < 5) { ... }', 'else if (a < 5) { ... }', ['else has no condition of its own.', 'else-এর নিজের কোনো শর্ত নেই।']]
],
q:[
{id:'run', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int a = 3;
if (a > 5) {
    printf("Big ");
}
printf("End");`, o:['End', 'Big End', 'Big', '3'], e:['3 > 5 is false, so the block is skipped.', '3 > 5 মিথ্যা, তাই ব্লকটি বাদ যায়।']},
{id:'even', t:'fill', q:['Check whether n is even.', 'n জোড় কি না দেখো।'], c:'if (n ___ 2 ___ 0) {\n    printf("Even");\n}', a:['%', '=='], e:['An even number leaves no remainder when divided by 2.', 'জোড় সংখ্যাকে 2 দিয়ে ভাগ করলে ভাগশেষ থাকে না।']},
{id:'bug', t:'bug', q:['It always prints Yes. Which line is the cause?', 'সবসময় Yes প্রিন্ট হয়। কোন লাইনের জন্য?'], l:['int a = 3;', 'if (a = 10) {', '    printf("Yes");', '} else {', '    printf("No");', '}'], a:1, f:'if (a == 10) {', e:['= stores 10 in a. Use == to compare.', '= দিলে a-তে 10 বসে। তুলনায় == লাগে।']},
{id:'ladder', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int m = 85;
if (m >= 33) {
    printf("Pass");
} else if (m >= 80) {
    printf("A+");
} else {
    printf("Fail");
}`, o:['Pass', 'A+', 'PassA+', 'Fail'], e:['The first true condition wins. The highest mark should be checked first.', 'প্রথম সত্য শর্তটিই চলে। বড় নম্বর আগে যাচাই করা উচিত।']},
{id:'range', t:'mcq', q:['Which condition is true when a is from 1 to 10?', 'a, 1 থেকে 10-এর মধ্যে হলে কোন শর্ত সত্য হবে?'], o:['a >= 1 && a <= 10', 'a >= 1 || a <= 10', '1 <= a <= 10', 'a > 1 && a < 10'], e:['Both limits must hold, so use && with >= and <=.', 'দুটি সীমাই মানতে হবে, তাই &&, সাথে >= ও <=।']},
{id:'order', t:'order', q:['Print Pass for 33 or more, otherwise Fail.', '33 বা বেশি হলে Pass, না হলে Fail প্রিন্ট করো।'], b:['if (m >= 33) {', '    printf("Pass");', '} else {', '    printf("Fail");', '}'], e:['The condition is for Pass, so Pass comes first.', 'শর্তটি Pass-এর জন্য, তাই Pass আগে আসে।']},
{id:'nested', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int a = 12;
if (a > 10) {
    if (a > 20) {
        printf("X");
    } else {
        printf("Y");
    }
} else {
    printf("Z");
}`, o:['Y', 'X', 'Z', 'YZ'], e:['12 > 10 is true, 12 > 20 is false, so the inner else runs.', '12 > 10 সত্য, 12 > 20 মিথ্যা, তাই ভেতরের else চলে।']},
{id:'sign', t:'code', kind:'complete', q:['Complete the program: print Positive for a number above 0, otherwise print Not positive.', 'প্রোগ্রামটি সম্পূর্ণ করো: 0-এর বড় হলে Positive, না হলে Not positive প্রিন্ট করবে।'], s:P`int n;
scanf("%d", &n);
if (n > 0) {
    printf("Positive");
}
/* add the other path */`, g:P`int n;
scanf("%d", &n);
if (n > 0) {
    printf("Positive");
} else {
    printf("Not positive");
}`, tests:[['5', 'Positive'], ['-2', 'Not positive'], ['0', 'Not positive']], h:['Add else { } after the closing brace of if.', 'if-এর শেষ ব্রেসের পরে else { } যোগ করো।'], e:['0 is not positive, so it goes to else.', '0 ধনাত্মক নয়, তাই else-এ যায়।']},
{id:'odd', t:'code', kind:'logic', q:['Read a number. Print Even if it is even, otherwise print Odd.', 'একটি সংখ্যা পড়ো। জোড় হলে Even, না হলে Odd প্রিন্ট করো।'], s:EMPTY, g:P`int n;
scanf("%d", &n);
if (n % 2 == 0) {
    printf("Even");
} else {
    printf("Odd");
}`, tests:[['4', 'Even'], ['7', 'Odd'], ['0', 'Even'], ['101', 'Odd']], need:[useScanf], h:['Use n % 2 == 0 as the condition.', 'শর্ত হিসেবে n % 2 == 0 ব্যবহার করো।'], e:['The remainder tells even from odd.', 'ভাগশেষ দেখেই জোড়-বিজোড় বোঝা যায়।']},
{id:'fix', t:'code', kind:'debug', q:['Pass or fail: 33 or more is Pass. This program prints both words. Fix it.', 'পাস না ফেল: 33 বা বেশি হলে Pass। প্রোগ্রামটি দুটি শব্দই প্রিন্ট করছে। ঠিক করো।'], s:P`int m;
scanf("%d", &m);
if (m >= 33);
{
    printf("Pass");
}
if (m < 33) {
    printf("Fail");
}`, g:P`int m;
scanf("%d", &m);
if (m >= 33)
{
    printf("Pass");
}
if (m < 33) {
    printf("Fail");
}`, tests:[['40', 'Pass'], ['20', 'Fail'], ['33', 'Pass']], h:['Look for a semicolon that should not be there.', 'একটি অপ্রয়োজনীয় সেমিকোলন খুঁজে বের করো।'], e:['The ; after if ( ) cut it off from its block.', 'if ( )-এর পরের ; ব্লকটিকে আলাদা করে দিয়েছিল।']},
{id:'max2', t:'code', kind:'logic', q:['Read two numbers and print the larger one.', 'দুটি সংখ্যা পড়ে বড়টি প্রিন্ট করো।'], s:EMPTY, g:P`int a, b;
scanf("%d %d", &a, &b);
if (a > b) {
    printf("%d", a);
} else {
    printf("%d", b);
}`, tests:[['5 9', '9'], ['12 3', '12'], ['-5 -8', '-5'], ['4 4', '4']], need:[useScanf], h:['If a > b print a, otherwise print b.', 'a > b হলে a, না হলে b প্রিন্ট করো।'], e:['When they are equal, printing either one is right.', 'সমান হলে যেকোনোটি প্রিন্ট করলেই ঠিক।']},
{id:'max3', t:'code', kind:'logic', q:['Read three numbers and print the largest.', 'তিনটি সংখ্যা পড়ে সবচেয়ে বড়টি প্রিন্ট করো।'], s:EMPTY, g:P`int a, b, c;
scanf("%d %d %d", &a, &b, &c);
if (a >= b && a >= c) {
    printf("%d", a);
} else if (b >= a && b >= c) {
    printf("%d", b);
} else {
    printf("%d", c);
}`, tests:[['3 9 5', '9'], ['8 2 1', '8'], ['1 2 7', '7'], ['6 6 2', '6'], ['-1 -2 -3', '-1']], need:[useScanf], h:['a is the largest when a >= b && a >= c.', 'a >= b && a >= c হলে a সবচেয়ে বড়।'], e:['>= keeps the answer right even when two numbers are equal.', 'দুটি সমান হলেও >= দিলে উত্তর ঠিক থাকে।']},
{id:'grade', t:'code', kind:'logic', q:['Read a mark from 0 to 100 and print the grade: 80 or more A+, 60 to 79 A, 33 to 59 Pass, below 33 F.', '0 থেকে 100-এর মধ্যে নম্বর পড়ে গ্রেড প্রিন্ট করো: 80 বা বেশি A+, 60 থেকে 79 A, 33 থেকে 59 Pass, 33-এর নিচে F।'], s:EMPTY, g:P`int m;
scanf("%d", &m);
if (m >= 80) {
    printf("A+");
} else if (m >= 60) {
    printf("A");
} else if (m >= 33) {
    printf("Pass");
} else {
    printf("F");
}`, tests:[['92', 'A+'], ['80', 'A+'], ['79', 'A'], ['60', 'A'], ['45', 'Pass'], ['33', 'Pass'], ['10', 'F']], need:[useScanf], h:['Start from the highest mark and go down with else if.', 'সবচেয়ে বড় নম্বর থেকে শুরু করে else if দিয়ে নিচে নামো।'], e:['Because 80 is checked first, m >= 60 already means below 80.', '80 আগে যাচাই হয়, তাই m >= 60 মানে এমনিতেই 80-এর নিচে।']}
]},

/* ------------------------------------------------------------------ 7 */
{id:'for', place:['Loop Kingdom', 'লুপ কিংডম'], name:['The for loop', 'for লুপ'],
keys:['for (i = 1; i <= |; i++) {\n    \n}', 'int i, n, sum = 0;', 'scanf("%d", &|);', 'sum = sum + i;', 'printf("%d", sum);', 'i++', 'i = i + 2'],
teach:[
{h:['Why do we need loops?', 'লুপ কেন লাগে?'], p:['To print 1 to 5 you could write five printf() lines. To print 1 to 1000 you would need a thousand. A loop repeats the same lines for you. C has three loops: for, while and do-while.', '1 থেকে 5 প্রিন্ট করতে পাঁচটি printf() লেখা যায়। কিন্তু 1 থেকে 1000-এর জন্য লাগবে এক হাজারটি। লুপ একই লাইন বারবার চালিয়ে দেয়। C-তে লুপ তিনটি: for, while ও do-while।'], syn:'', eg:P`int i;
for (i = 1; i <= 5; i++) {
    printf("%d ", i);
}`},
{h:['The three parts of for', 'for-এর তিনটি অংশ'], p:['Initialization runs once at the start. The condition is checked before every round. The change, such as i++, happens after every round. When the condition becomes false, the loop ends. Press Step to watch it.', 'শুরুতে একবার চলে ইনিশিয়ালাইজেশন। প্রতিবার ঘোরার আগে শর্ত দেখা হয়। প্রতিবার ঘোরার পরে পরিবর্তন হয়, যেমন i++। শর্ত মিথ্যা হলে লুপ শেষ। ধাপে ধাপে দেখতে "ধাপে চালাও" চাপো।'], syn:'for (initialization; condition; change) {\n    ...\n}', eg:P`int i;
for (i = 1; i <= 3; i++) {
    printf("%d ", i);
}
printf("Now i = %d", i);`},
{h:['Counting up and down', 'সামনে ও পেছনে গোনা'], p:['i++ adds 1 and i-- takes 1 away. i = i + 2 (or i += 2) jumps by 2. To count down, start from the big number and use >= in the condition. Change the for line below to i = 2; i <= 10; i = i + 2 and run it.', 'i++ এক বাড়ায়, i-- এক কমায়। i = i + 2 (বা i += 2) দুই করে বাড়ায়। উল্টো গুনতে বড় সংখ্যা থেকে শুরু করো এবং শর্তে >= দাও। নিচের for লাইনটি বদলে i = 2; i <= 10; i = i + 2 লিখে চালিয়ে দেখো।'], syn:'for (i = 10; i >= 1; i--)\nfor (i = 2; i <= 10; i = i + 2)', eg:P`int i;
for (i = 5; i >= 1; i--) {
    printf("%d ", i);
}`},
{h:['Sum of a series: 1 + 2 + 3 + ... + N', 'ধারার যোগফল: 1 + 2 + 3 + ... + N'], p:['This is the most common loop question in HSC. Keep a box named sum and start it at 0. In each round add the next term: sum = sum + i. When the loop ends, sum holds the answer, so print it after the loop. Press Step and watch sum grow.', 'HSC-তে লুপের সবচেয়ে বেশি আসা প্রশ্ন এটি। sum নামে একটি বাক্স রাখো, শুরুতে মান 0। প্রতিবার পরের পদটি যোগ করো: sum = sum + i। লুপ শেষ হলে sum-এ উত্তর থাকে, তাই লুপের পরে প্রিন্ট করো। "ধাপে চালাও" চেপে দেখো sum কীভাবে বাড়ে।'], syn:'sum = 0;\nfor (i = 1; i <= n; i++) {\n    sum = sum + i;\n}', eg:P`int i, n, sum = 0;
scanf("%d", &n);
for (i = 1; i <= n; i++) {
    sum = sum + i;
}
printf("Sum = %d", sum);`, in:'5'},
{h:['Other series: change the start and the step', 'অন্য ধারা: শুরু ও ধাপ বদলাও'], p:['Ask two questions about the series. What is the first term? How much does it grow each time? 1 + 3 + 5 + ... starts at 1 and grows by 2. 2 + 4 + 6 + ... starts at 2 and grows by 2. 5 + 10 + 15 + ... starts at 5 and grows by 5. The rest of the program stays the same.', 'ধারা দেখে দুটি প্রশ্ন করো। প্রথম পদ কত? প্রতিবার কত বাড়ে? 1 + 3 + 5 + ... শুরু 1, বাড়ে 2 করে। 2 + 4 + 6 + ... শুরু 2, বাড়ে 2 করে। 5 + 10 + 15 + ... শুরু 5, বাড়ে 5 করে। প্রোগ্রামের বাকি অংশ একই থাকে।'], syn:'1+3+5+...+n    for (i = 1; i <= n; i = i + 2)\n2+4+6+...+n    for (i = 2; i <= n; i = i + 2)\n5+10+15+...+n  for (i = 5; i <= n; i = i + 5)', eg:P`int i, n, sum = 0;
scanf("%d", &n);
for (i = 1; i <= n; i = i + 2) {
    sum = sum + i;
}
printf("Sum = %d", sum);`, in:'9'},
{h:['Series of squares', 'বর্গের ধারা'], p:['In 1² + 2² + 3² + ... + N² the counter still goes 1, 2, 3. Only the term changes: add i * i in place of i. C has no ² sign, so write i * i.', '1² + 2² + 3² + ... + N² ধারায় i আগের মতোই 1, 2, 3 হয়। শুধু পদটি বদলায়: i-এর বদলে i * i যোগ করো। C-তে ² চিহ্ন নেই, তাই i * i লিখতে হয়।'], syn:'sum = sum + i * i;', eg:P`int i, n, sum = 0;
scanf("%d", &n);
for (i = 1; i <= n; i++) {
    sum = sum + i * i;
}
printf("Sum = %d", sum);`, in:'3'}
],
wrong:[
['for (i = 1, i <= 5, i++)', 'for (i = 1; i <= 5; i++)', ['Semicolons separate the three parts.', 'তিনটি অংশ সেমিকোলন দিয়ে আলাদা হয়।']],
['for (i = 1; i <= 5; i++);', 'for (i = 1; i <= 5; i++)', ['The last ; gives the loop an empty body.', 'শেষের ; লুপের ভেতর ফাঁকা করে দেয়।']],
['int i, sum;\nfor (...) sum = sum + i;', 'int i, sum = 0;\nfor (...) sum = sum + i;', ['sum must start from 0, or it holds garbage.', 'sum শুরুতে 0 হতে হবে, না হলে এতে গার্বেজ থাকে।']],
['sum = i;', 'sum = sum + i;', ['sum = i forgets the old total.', 'sum = i লিখলে আগের যোগফল হারিয়ে যায়।']]
],
q:[
{id:'parts', t:'mcq', c:'for (i = 1; i <= 5; i++)', q:['Which part is the condition?', 'কোন অংশটি শর্ত?'], o:['i <= 5', 'i = 1', 'i++', 'for'], e:['i = 1 is the start and i++ is the change.', 'i = 1 হলো শুরু, i++ হলো পরিবর্তন।']},
{id:'count', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int i;
for (i = 1; i < 5; i++) {
    printf("%d ", i);
}`, o:['1 2 3 4', '1 2 3 4 5', '0 1 2 3 4', '5'], e:['i < 5 stops before 5.', 'i < 5 হওয়ায় 5-এর আগেই থামে।']},
{id:'ten', t:'code', kind:'write', q:['Print the numbers 1 to 10 with a for loop, with a space between them.', 'for লুপ দিয়ে 1 থেকে 10 প্রিন্ট করো, মাঝে ফাঁকা রেখে।'], s:EMPTY, g:P`int i;
for (i = 1; i <= 10; i++) {
    printf("%d ", i);
}`, tests:[['', '1 2 3 4 5 6 7 8 9 10']], need:[useFor], h:['Declare int i; first. Print with "%d " so there is a space.', 'আগে int i; লেখো। ফাঁকা রাখতে "%d " দিয়ে প্রিন্ট করো।'], e:['Your first loop does the work of ten lines.', 'তোমার প্রথম লুপ দশ লাইনের কাজ করে দিল।']},
{id:'evens', t:'code', kind:'complete', q:['Complete the for line so that it prints the even numbers from 2 to 20.', 'for লাইনটি সম্পূর্ণ করো, যেন 2 থেকে 20 পর্যন্ত জোড় সংখ্যা প্রিন্ট হয়।'], s:P`int i;
for (i = 1; i <= 1; i++) {
    printf("%d ", i);
}`, g:P`int i;
for (i = 2; i <= 20; i = i + 2) {
    printf("%d ", i);
}`, tests:[['', '2 4 6 8 10 12 14 16 18 20']], need:[useFor], h:['Start at 2 and add 2 each time.', '2 থেকে শুরু করে প্রতিবার 2 বাড়াও।'], e:['You can also go one by one and check i % 2 == 0.', 'এক এক করে গিয়ে i % 2 == 0 দেখেও করা যায়।']},
{id:'odds', t:'code', kind:'debug', q:['It should print the odd numbers 1 3 5 7 9, but something is wrong. Fix it.', 'বিজোড় সংখ্যা 1 3 5 7 9 প্রিন্ট হওয়ার কথা, কিন্তু ভুল আছে। ঠিক করো।'], s:P`int i;
for (i = 1; i <= 10; i++); {
    if (i % 2 == 0) {
        printf("%d ", i);
    }
}`, g:P`int i;
for (i = 1; i <= 10; i++) {
    if (i % 2 == 1) {
        printf("%d ", i);
    }
}`, tests:[['', '1 3 5 7 9']], need:[useFor], h:['There is an extra ; and the condition picks the wrong kind of number.', 'একটি বাড়তি ; আছে, আর শর্তটি ভুল ধরনের সংখ্যা বেছে নিচ্ছে।'], e:['The ; gave the loop an empty body, and odd numbers leave remainder 1.', '; লুপের ভেতর ফাঁকা করে দিয়েছিল, আর বিজোড় সংখ্যার ভাগশেষ 1।']},
{id:'trace', t:'predict', q:['Trace the loop. What is printed?', 'লুপটি ধাপে ধাপে মেলাও। কী প্রিন্ট হবে?'], c:P`int i, sum = 0;
for (i = 1; i <= 4; i++) {
    sum = sum + i;
}
printf("%d", sum);`, o:['10', '4', '6', '1234'], e:['sum becomes 1, 3, 6, then 10.', 'sum হয় 1, 3, 6, তারপর 10।']},
{id:'series', t:'mcq', q:['Which for line fits the series 1 + 4 + 7 + 10 + ... + n?', '1 + 4 + 7 + 10 + ... + n ধারার জন্য কোন for লাইনটি সঠিক?'], o:['for (i = 1; i <= n; i = i + 3)', 'for (i = 1; i <= n; i = i + 4)', 'for (i = 3; i <= n; i = i + 1)', 'for (i = 4; i <= n; i = i + 3)'], e:['The first term is 1 and each term is 3 more.', 'প্রথম পদ 1, আর প্রতিটি পদ 3 করে বেশি।']},
{id:'fillsum', t:'fill', q:['Find the sum 1 + 2 + 3 + ... + 100.', '1 + 2 + 3 + ... + 100-এর যোগফল বের করো।'], c:'int i, sum = ___;\nfor (i = 1; i <= ___; i++) {\n    sum = ___ + i;\n}\nprintf("%d", sum);', a:['0', '100', 'sum'], e:['Start at 0, go up to 100, and add to the old sum.', '0 থেকে শুরু, 100 পর্যন্ত, আর আগের sum-এর সাথে যোগ।']},
{id:'orders', t:'order', q:['Arrange the lines to find 1 + 2 + ... + 10 and print it once.', '1 + 2 + ... + 10-এর যোগফল বের করে একবার প্রিন্ট করতে লাইনগুলো সাজাও।'], b:['int i, sum = 0;', 'for (i = 1; i <= 10; i++) {', '    sum = sum + i;', '}', 'printf("%d", sum);'], e:['printf() comes after the loop, so it runs once.', 'printf() লুপের পরে, তাই একবারই চলে।']},
{id:'sumn', t:'code', kind:'logic', q:['Read N and print the sum 1 + 2 + 3 + ... + N.', 'N পড়ে 1 + 2 + 3 + ... + N ধারার যোগফল প্রিন্ট করো।'], s:EMPTY, g:P`int n, i, sum = 0;
scanf("%d", &n);
for (i = 1; i <= n; i++) {
    sum = sum + i;
}
printf("%d", sum);`, tests:[['5', '15'], ['10', '55'], ['100', '5050'], ['1', '1']], need:[useScanf, useFor], h:['Set sum = 0 before the loop, and print after the loop ends.', 'লুপের আগে sum = 0 দাও, লুপ শেষ হলে প্রিন্ট করো।'], e:['sum collects one term in each round.', 'প্রতিবার sum-এ একটি করে পদ জমা হয়।']},
{id:'sumeven', t:'code', kind:'logic', q:['Read N and print the sum 2 + 4 + 6 + ... + N.', 'N পড়ে 2 + 4 + 6 + ... + N ধারার যোগফল প্রিন্ট করো।'], s:EMPTY, g:P`int n, i, sum = 0;
scanf("%d", &n);
for (i = 2; i <= n; i = i + 2) {
    sum = sum + i;
}
printf("%d", sum);`, tests:[['10', '30'], ['2', '2'], ['100', '2550'], ['6', '12']], need:[useScanf, useFor], h:['The first term is 2 and it grows by 2.', 'প্রথম পদ 2, বাড়ে 2 করে।'], e:['Only the start and the step changed.', 'শুধু শুরু আর ধাপ বদলেছে।']},
{id:'sumsq', t:'code', kind:'logic', q:['Read N and print the sum 1² + 2² + 3² + ... + N².', 'N পড়ে 1² + 2² + 3² + ... + N² ধারার যোগফল প্রিন্ট করো।'], s:EMPTY, g:P`int n, i, sum = 0;
scanf("%d", &n);
for (i = 1; i <= n; i++) {
    sum = sum + i * i;
}
printf("%d", sum);`, tests:[['3', '14'], ['5', '55'], ['10', '385'], ['1', '1']], need:[useScanf, useFor], h:['The counter goes 1, 2, 3. Add i * i in each round.', 'i হয় 1, 2, 3। প্রতিবার i * i যোগ করো।'], e:['1 + 4 + 9 = 14 when N is 3.', 'N যদি 3 হয়, 1 + 4 + 9 = 14।']},
{id:'table1', t:'code', kind:'logic', q:['Read n and print its multiplication table from 1 to 10 on one line. For 5 print: 5 10 15 20 25 30 35 40 45 50', 'n পড়ে 1 থেকে 10 পর্যন্ত তার নামতার ফল এক লাইনে প্রিন্ট করো। 5 হলে: 5 10 15 20 25 30 35 40 45 50'], s:EMPTY, g:P`int n, i;
scanf("%d", &n);
for (i = 1; i <= 10; i++) {
    printf("%d ", n * i);
}`, tests:[['5', TEN.map(i => 5 * i).join(' ')], ['12', TEN.map(i => 12 * i).join(' ')]], need:[useScanf, useFor], h:['Print n * i in each round, with a space after %d.', 'প্রতিবার n * i প্রিন্ট করো, %d-এর পরে একটি ফাঁকা দাও।'], e:['One line inside the loop makes the whole table.', 'লুপের ভেতরের এক লাইনেই পুরো নামতা।']}
]},

/* ------------------------------------------------------------------ 8 */
{id:'while', place:['While Waterway', 'হোয়াইল ওয়াটারওয়ে'], name:['The while loop', 'while লুপ'],
keys:['while (|) {\n    \n}', 'int i = 1, n, sum = 0;', 'scanf("%d", &|);', 'sum = sum + i;', 'i++;', 'i = i + 2;', 'printf("%d", sum);'],
teach:[
{h:['The while loop', 'while লুপ'], p:['while has only the condition in brackets. You write the start before the loop and the change inside it. The condition is checked first, so if it is false at the start, the block never runs.', 'while-এর বন্ধনীতে শুধু শর্ত থাকে। শুরুটা লিখতে হয় লুপের আগে, পরিবর্তন লুপের ভেতরে। শর্ত আগে দেখা হয়, তাই শুরুতেই মিথ্যা হলে ব্লকটি একবারও চলে না।'], syn:'initialization;\nwhile (condition) {\n    ...\n    change;\n}', eg:P`int i = 1;
while (i <= 4) {
    printf("%d ", i);
    i++;
}`},
{h:['From for to while', 'for থেকে while'], p:['Both loops need a start, a condition and a change. for keeps all three on one line. while spreads them out. Board questions often ask you to write the same program with another loop.', 'দুটি লুপেই শুরু, শর্ত ও পরিবর্তন লাগে। for তিনটিকে এক লাইনে রাখে, while আলাদা আলাদা জায়গায় রাখে। বোর্ডের প্রশ্নে প্রায়ই একই প্রোগ্রাম অন্য লুপ দিয়ে লিখতে বলা হয়।'], syn:'for (i = 1; i <= n; i++) { ... }\n\ni = 1;\nwhile (i <= n) { ...  i++; }', eg:P`int i;
for (i = 1; i <= 3; i++) {
    printf("%d ", i);
}
i = 1;
while (i <= 3) {
    printf("%d ", i);
    i++;
}`},
{h:['Sum of a series with while', 'while দিয়ে ধারার যোগফল'], p:['The idea is the same: sum starts at 0 and gets one term in each round. First add i to sum, then change i. Both lines stay inside { }. Press Step to follow i and sum.', 'নিয়ম একই: sum শুরু হয় 0 দিয়ে, প্রতিবার একটি পদ যোগ হয়। আগে sum-এ i যোগ করো, তারপর i বদলাও। দুটি লাইনই { }-এর ভেতরে থাকবে। "ধাপে চালাও" চেপে i ও sum দেখো।'], syn:'i = 1; sum = 0;\nwhile (i <= n) {\n    sum = sum + i;\n    i++;\n}', eg:P`int i = 1, n, sum = 0;
scanf("%d", &n);
while (i <= n) {
    sum = sum + i;
    i++;
}
printf("Sum = %d", sum);`, in:'5'},
{h:['Sum of the digits of a number', 'সংখ্যার অঙ্কগুলোর যোগফল'], p:['n % 10 gives the last digit and n / 10 removes it. Repeat until n becomes 0. while suits this, because you do not know how many digits there are.', 'n % 10 শেষ অঙ্কটি দেয়, আর n / 10 সেটি ফেলে দেয়। n শূন্য না হওয়া পর্যন্ত চালাও। কয়টি অঙ্ক আছে আগে জানা নেই, তাই while মানানসই।'], syn:'while (n > 0) {\n    sum = sum + n % 10;\n    n = n / 10;\n}', eg:P`int n, sum = 0;
scanf("%d", &n);
while (n > 0) {
    sum = sum + n % 10;
    n = n / 10;
}
printf("Sum = %d", sum);`, in:'345'}
],
wrong:[
['while (i <= n)\n    sum = sum + i;\n    i++;', 'while (i <= n) {\n    sum = sum + i;\n    i++;\n}', ['Without { } only the first line belongs to the loop.', '{ } না দিলে শুধু প্রথম লাইনটি লুপের অংশ হয়।']],
['int i;\nwhile (i <= 5)', 'int i = 1;\nwhile (i <= 5)', ['Give i a value before the loop.', 'লুপের আগে i-এর মান দাও।']],
['i++;\nsum = sum + i;', 'sum = sum + i;\ni++;', ['If i changes first, the first term is missed.', 'আগে i বদলালে প্রথম পদটি বাদ পড়ে।']]
],
q:[
{id:'where', t:'mcq', q:['In a while loop, where do you normally write i++?', 'while লুপে i++ সাধারণত কোথায় লেখা হয়?'], o:[['Inside the loop body', 'লুপের ভেতরে'], ['Before the loop', 'লুপের আগে'], ['After the loop', 'লুপের পরে'], ['In the header file', 'হেডার ফাইলে']], e:['It has to happen in every round.', 'প্রতিবার ঘোরার সময় এটি হতে হবে।']},
{id:'order', t:'order', q:['Print 1 to 5 with a while loop.', 'while লুপ দিয়ে 1 থেকে 5 প্রিন্ট করো।'], b:['int i = 1;', 'while (i <= 5) {', '    printf("%d ", i);', '    i++;', '}'], e:['Start, condition, work, change.', 'শুরু, শর্ত, কাজ, পরিবর্তন।']},
{id:'after', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int i = 1;
while (i <= 3) {
    i++;
    printf("%d ", i);
}`, o:['2 3 4', '1 2 3', '2 3', '1 2 3 4'], e:['i grows before it is printed, so the numbers are one bigger.', 'প্রিন্টের আগেই i বাড়ে, তাই সংখ্যাগুলো এক বেশি।']},
{id:'zero', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int i = 9;
while (i < 5) {
    printf("%d ", i);
    i++;
}
printf("End");`, o:['End', '9 End', '5 End', '9'], e:['9 < 5 is false from the start, so the body never runs.', 'শুরুতেই 9 < 5 মিথ্যা, তাই ভেতরের অংশ একবারও চলে না।']},
{id:'tracew', t:'predict', q:['Trace the loop. What is printed?', 'লুপটি ধাপে ধাপে মেলাও। কী প্রিন্ট হবে?'], c:P`int i = 1, sum = 0;
while (i <= 7) {
    sum = sum + i;
    i = i + 2;
}
printf("%d", sum);`, o:['16', '28', '9', '7'], e:['1 + 3 + 5 + 7 = 16.', '1 + 3 + 5 + 7 = 16।']},
{id:'fillw', t:'fill', q:['Find the sum 1 + 2 + 3 + ... + 50.', '1 + 2 + 3 + ... + 50-এর যোগফল বের করো।'], c:'int i = 1, sum = 0;\n___ (i <= 50) {\n    sum = sum + ___;\n    ___;\n}\nprintf("%d", sum);', a:['while', 'i', ['i++', '++i', 'i=i+1', 'i+=1']], e:['Condition, add the term, move to the next term.', 'শর্ত, পদ যোগ, তারপর পরের পদে যাওয়া।']},
{id:'bugsum', t:'bug', q:['It should give 1 + 2 + ... + 10, but it gives 10. Which line is wrong?', '1 + 2 + ... + 10 আসার কথা, কিন্তু 10 আসছে। কোন লাইনটি ভুল?'], l:['int i = 1, sum = 0;', 'while (i <= 10) {', '    sum = i;', '    i++;', '}', 'printf("%d", sum);'], a:2, f:'    sum = sum + i;', e:['sum = i throws away the old total each time.', 'sum = i লিখলে প্রতিবার আগের যোগফল মুছে যায়।']},
{id:'reverse', t:'code', kind:'write', q:['Read n and print the numbers from n down to 1 with a while loop.', 'n পড়ো এবং while লুপ দিয়ে n থেকে 1 পর্যন্ত উল্টো দিকে প্রিন্ট করো।'], s:EMPTY, g:P`int n;
scanf("%d", &n);
while (n >= 1) {
    printf("%d ", n);
    n--;
}`, tests:[['5', '5 4 3 2 1'], ['3', '3 2 1'], ['1', '1']], need:[useScanf, useWhile], h:['Go on while n >= 1, and use n-- in each round.', 'n >= 1 থাকা পর্যন্ত চালাও, প্রতিবার n-- দাও।'], e:['n itself can be the counter.', 'n নিজেই কাউন্টার হিসেবে কাজ করতে পারে।']},
{id:'fixodd', t:'code', kind:'debug', q:['It should print the sum 1 + 3 + 5 + ... + n, but the answer is wrong. Fix it.', '1 + 3 + 5 + ... + n-এর যোগফল প্রিন্ট হওয়ার কথা, কিন্তু উত্তর ভুল আসে। ঠিক করো।'], s:P`int i = 1, n, sum = 0;
scanf("%d", &n);
while (i <= n) {
    i = i + 2;
    sum = sum + i;
}
printf("%d", sum);`, g:P`int i = 1, n, sum = 0;
scanf("%d", &n);
while (i <= n) {
    sum = sum + i;
    i = i + 2;
}
printf("%d", sum);`, tests:[['5', '9'], ['9', '25'], ['1', '1']], need:[useScanf, useWhile], h:['Look at the order of the two lines inside the loop.', 'লুপের ভেতরের দুই লাইনের ক্রম দেখো।'], e:['Add first, then change i. Otherwise the first term is missed.', 'আগে যোগ, পরে i বদল। না হলে প্রথম পদ বাদ পড়ে।']},
{id:'sumw', t:'code', kind:'logic', q:['Read N and print the sum 1 + 2 + 3 + ... + N with a while loop.', 'while লুপ দিয়ে N পড়ে 1 + 2 + 3 + ... + N ধারার যোগফল প্রিন্ট করো।'], s:EMPTY, g:P`int n, i = 1, sum = 0;
scanf("%d", &n);
while (i <= n) {
    sum = sum + i;
    i++;
}
printf("%d", sum);`, tests:[['5', '15'], ['10', '55'], ['50', '1275'], ['1', '1']], need:[useScanf, useWhile], h:['Start with i = 1 and sum = 0. Inside the loop, add i to sum and then do i++.', 'i = 1 ও sum = 0 দিয়ে শুরু। লুপের ভেতরে sum-এ i যোগ করো, তারপর i++।'], e:['Same idea as the for loop, with the parts in different places.', 'for লুপের মতোই, শুধু অংশগুলো আলাদা জায়গায়।']},
{id:'sum5', t:'code', kind:'logic', q:['Read N and print the sum 5 + 10 + 15 + ... + N with a while loop.', 'while লুপ দিয়ে N পড়ে 5 + 10 + 15 + ... + N ধারার যোগফল প্রিন্ট করো।'], s:EMPTY, g:P`int n, i = 5, sum = 0;
scanf("%d", &n);
while (i <= n) {
    sum = sum + i;
    i = i + 5;
}
printf("%d", sum);`, tests:[['15', '30'], ['5', '5'], ['50', '275'], ['100', '1050']], need:[useScanf, useWhile], h:['The first term is 5 and it grows by 5.', 'প্রথম পদ 5, বাড়ে 5 করে।'], e:['Start and step come straight from the series.', 'শুরু ও ধাপ ধারা দেখেই পাওয়া যায়।']},
{id:'digits', t:'code', kind:'logic', q:['Read a positive number and print the sum of its digits. For 123 print 6.', 'একটি ধনাত্মক সংখ্যা পড়ে তার অঙ্কগুলোর যোগফল প্রিন্ট করো। 123 হলে 6।'], s:EMPTY, g:P`int n, sum = 0;
scanf("%d", &n);
while (n > 0) {
    sum = sum + n % 10;
    n = n / 10;
}
printf("%d", sum);`, tests:[['123', '6'], ['7', '7'], ['4075', '16'], ['1000', '1']], need:[useScanf, useWhile], h:['n % 10 gives the last digit. n / 10 removes it.', 'n % 10 শেষ অঙ্ক দেয়। n / 10 সেটি ফেলে দেয়।'], e:['Take the last digit, add it, remove it, repeat.', 'শেষ অঙ্ক নাও, যোগ করো, ফেলে দাও, আবার করো।']}
]},

/* ------------------------------------------------------------------ 9 */
{id:'dowhile', place:['Do-While Dock', 'ডু-হোয়াইল ডক'], name:['The do-while loop', 'do-while লুপ'],
keys:['do {\n    |\n} while ();', 'int i = 1, n, sum = 0;', 'scanf("%d", &|);', 'sum = sum + i;', 'i++;', 'i = i + 2;', 'printf("%d", sum);'],
teach:[
{h:['The do-while loop', 'do-while লুপ'], p:['do-while runs the block first and checks the condition after. If the condition is true, it goes round again. Remember the semicolon after while ( ).', 'do-while আগে ব্লক চালায়, পরে শর্ত দেখে। শর্ত সত্য হলে আবার ঘোরে। while ( )-এর পরে সেমিকোলন দিতে ভুলো না।'], syn:'initialization;\ndo {\n    ...\n    change;\n} while (condition);', eg:P`int i = 1;
do {
    printf("%d ", i);
    i++;
} while (i <= 5);`},
{h:['It always runs at least once', 'অন্তত একবার চলবেই'], p:['This is the big difference. When the condition is false from the start, while runs zero times but do-while runs once.', 'এটাই মূল পার্থক্য। শুরু থেকেই শর্ত মিথ্যা হলে while একবারও চলে না, কিন্তু do-while একবার চলে।'], syn:'while      check first, then run\ndo-while   run first, then check', eg:P`int i = 10;
while (i <= 5) {
    printf("while ");
    i++;
}
do {
    printf("do-while ");
    i++;
} while (i <= 5);`},
{h:['Sum of a series with do-while', 'do-while দিয়ে ধারার যোগফল'], p:['Only the place of the condition changes. sum still starts at 0, and the lines inside are the same as in the while loop.', 'শুধু শর্তের জায়গা বদলায়। sum আগের মতোই 0 দিয়ে শুরু, আর ভেতরের লাইনগুলো while লুপের মতোই।'], syn:'i = 1; sum = 0;\ndo {\n    sum = sum + i;\n    i++;\n} while (i <= n);', eg:P`int i = 1, n, sum = 0;
scanf("%d", &n);
do {
    sum = sum + i;
    i++;
} while (i <= n);
printf("Sum = %d", sum);`, in:'5'},
{h:['One series, three loops', 'এক ধারা, তিন লুপ'], p:['Here is 2 + 4 + 6 + 8 + 10 with all three loops. The answer is 30 each time. for is the neatest when you know the start and the end. Use do-while when the work must happen at least once.', 'এখানে 2 + 4 + 6 + 8 + 10 তিনটি লুপ দিয়েই করা হয়েছে। প্রতিবার উত্তর 30। শুরু ও শেষ জানা থাকলে for সবচেয়ে পরিষ্কার। কাজটি অন্তত একবার করতেই হলে do-while।'], syn:'for        start, condition, change on one line\nwhile      condition at the top\ndo-while   condition at the bottom', eg:P`int i, sum = 0;
for (i = 2; i <= 10; i = i + 2) {
    sum = sum + i;
}
printf("%d ", sum);

i = 2;
sum = 0;
while (i <= 10) {
    sum = sum + i;
    i = i + 2;
}
printf("%d ", sum);

i = 2;
sum = 0;
do {
    sum = sum + i;
    i = i + 2;
} while (i <= 10);
printf("%d", sum);`}
],
wrong:[
['do {\n    ...\n} while (i <= 5)', 'do {\n    ...\n} while (i <= 5);', ['do-while ends with a semicolon.', 'do-while শেষ হয় সেমিকোলন দিয়ে।']],
['do (i <= 5) {\n    ...\n}', 'do {\n    ...\n} while (i <= 5);', ['The condition goes at the end, after while.', 'শর্ত বসে শেষে, while-এর পরে।']],
['do {\n    int sum = 0;\n    sum = sum + i;\n    i++;\n} while (i <= n);', 'int sum = 0;\ndo {\n    sum = sum + i;\n    i++;\n} while (i <= n);', ['Set sum to 0 before the loop, or it starts over in each round.', 'লুপের আগে sum = 0 দাও, না হলে প্রতিবার আবার 0 থেকে শুরু হয়।']]
],
q:[
{id:'least', t:'mcq', q:['Which loop always runs its body at least once?', 'কোন লুপের ভেতরের অংশ অন্তত একবার চলবেই?'], o:['do-while', 'while', 'for', 'if'], e:['It checks the condition only after the first round.', 'এটি প্রথমবার চলার পরে শর্ত দেখে।']},
{id:'once', t:'predict', q:['What does this program print?', 'প্রোগ্রামটি কী প্রিন্ট করবে?'], c:P`int i = 8;
do {
    printf("%d", i);
    i++;
} while (i < 5);`, o:['8', '89', '567', '0'], e:['The body runs once, then 9 < 5 is false.', 'একবার চলে, তারপর 9 < 5 মিথ্যা।']},
{id:'fill', t:'fill', q:['Complete the do-while loop.', 'do-while লুপটি সম্পূর্ণ করো।'], c:'int i = 1;\n___ {\n    printf("%d ", i);\n    i++;\n} ___ (i <= 5)___', a:['do', 'while', ';'], e:['do at the top, while and a semicolon at the bottom.', 'উপরে do, নিচে while ও সেমিকোলন।']},
{id:'semi', t:'bug', q:['One line has a mistake.', 'একটি লাইনে ভুল আছে।'], l:['int i = 1;', 'do {', '    printf("%d ", i);', '    i++;', '} while (i <= 3)'], a:4, f:'} while (i <= 3);', e:['The semicolon after while ( ) is missing.', 'while ( )-এর পরে সেমিকোলন নেই।']},
{id:'order', t:'order', q:['Print 3 2 1 with a do-while loop.', 'do-while লুপ দিয়ে 3 2 1 প্রিন্ট করো।'], b:['int i = 3;', 'do {', '    printf("%d ", i);', '    i--;', '} while (i >= 1);'], e:['Work first, change next, condition last.', 'আগে কাজ, তারপর পরিবর্তন, শেষে শর্ত।']},
{id:'traced', t:'predict', q:['Trace the loop. What is printed?', 'লুপটি ধাপে ধাপে মেলাও। কী প্রিন্ট হবে?'], c:P`int i = 1, sum = 0;
do {
    sum = sum + i * i;
    i++;
} while (i <= 3);
printf("%d", sum);`, o:['14', '6', '9', '30'], e:['1 + 4 + 9 = 14.', '1 + 4 + 9 = 14।']},
{id:'which', t:'mcq', q:['You must print a line exactly 20 times. Which loop fits best?', 'একটি লাইন ঠিক 20 বার প্রিন্ট করতে হবে। কোন লুপ সবচেয়ে মানানসই?'], o:['for', 'while', 'do-while', 'if-else'], e:['The number of rounds is known, so for is the clearest.', 'কতবার ঘুরবে জানা, তাই for সবচেয়ে পরিষ্কার।']},
{id:'five', t:'code', kind:'write', q:['Print the numbers 1 to 5 with a do-while loop, with a space between them.', 'do-while লুপ দিয়ে 1 থেকে 5 প্রিন্ট করো, মাঝে ফাঁকা রেখে।'], s:EMPTY, g:P`int i = 1;
do {
    printf("%d ", i);
    i++;
} while (i <= 5);`, tests:[['', '1 2 3 4 5']], need:[useDo], h:['Start with int i = 1; and end with } while (i <= 5);', 'int i = 1; দিয়ে শুরু, } while (i <= 5); দিয়ে শেষ করো।'], e:['Now you can write all three loops.', 'এখন তুমি তিনটি লুপই লিখতে পারো।']},
{id:'convert2', t:'code', kind:'complete', q:['This while loop finds 1 + 2 + ... + n. Change it into a do-while loop that gives the same answer.', 'এই while লুপ 1 + 2 + ... + n বের করে। একে do-while লুপে বদলাও, উত্তর একই থাকবে।'], s:P`int i = 1, n, sum = 0;
scanf("%d", &n);
while (i <= n) {
    sum = sum + i;
    i++;
}
printf("%d", sum);`, g:P`int i = 1, n, sum = 0;
scanf("%d", &n);
do {
    sum = sum + i;
    i++;
} while (i <= n);
printf("%d", sum);`, tests:[['5', '15'], ['10', '55'], ['1', '1']], need:[useDo], h:['Write do where while was, and move while ( ) with its semicolon to the end.', 'while-এর জায়গায় do লেখো, আর while ( ) সেমিকোলনসহ শেষে নাও।'], e:['Only the place of the condition changes.', 'শুধু শর্তের জায়গা বদলায়।']},
{id:'sumodd', t:'code', kind:'logic', q:['Read N and print the sum 1 + 3 + 5 + ... + N with a do-while loop.', 'do-while লুপ দিয়ে N পড়ে 1 + 3 + 5 + ... + N ধারার যোগফল প্রিন্ট করো।'], s:EMPTY, g:P`int i = 1, n, sum = 0;
scanf("%d", &n);
do {
    sum = sum + i;
    i = i + 2;
} while (i <= n);
printf("%d", sum);`, tests:[['5', '9'], ['9', '25'], ['99', '2500'], ['1', '1']], need:[useScanf, useDo], h:['Start at 1 and use i = i + 2.', '1 থেকে শুরু, আর i = i + 2 দাও।'], e:['The odd series starts at 1 and grows by 2.', 'বিজোড় ধারা 1 থেকে শুরু, 2 করে বাড়ে।']},
{id:'fact', t:'code', kind:'logic', q:['Read n (1 to 12) and print its factorial 1 × 2 × 3 × ... × n. Use any of the three loops.', 'n (1 থেকে 12) পড়ে তার ফ্যাক্টোরিয়াল 1 × 2 × 3 × ... × n প্রিন্ট করো। তিনটি লুপের যেকোনোটি ব্যবহার করো।'], s:EMPTY, g:P`int n, i, f = 1;
scanf("%d", &n);
for (i = 1; i <= n; i++) {
    f = f * i;
}
printf("%d", f);`, tests:[['5', '120'], ['1', '1'], ['3', '6'], ['12', '479001600']], need:[useScanf, useLoop], h:['Start with f = 1, not 0, and multiply by i in each round.', 'f = 1 দিয়ে শুরু করো, 0 নয়, আর প্রতিবার i দিয়ে গুণ করো।'], e:['For a product, start from 1. For a sum, start from 0.', 'গুণফলে শুরু 1 দিয়ে, যোগফলে 0 দিয়ে।']},
{id:'between', t:'code', kind:'logic', q:['Final challenge. Read two numbers a and b (a is smaller) and print the sum of all whole numbers from a to b. For 3 6 print 18. Use any loop.', 'শেষ চ্যালেঞ্জ। দুটি সংখ্যা a ও b পড়ো (a ছোট) এবং a থেকে b পর্যন্ত সব পূর্ণসংখ্যার যোগফল প্রিন্ট করো। 3 6 হলে 18। যেকোনো লুপ ব্যবহার করো।'], s:EMPTY, g:P`int a, b, i, sum = 0;
scanf("%d %d", &a, &b);
for (i = a; i <= b; i++) {
    sum = sum + i;
}
printf("%d", sum);`, tests:[['3 6', '18'], ['1 10', '55'], ['20 22', '63'], ['5 100', '5040']], need:[useScanf, useLoop], h:['Start the loop at a and stop at b.', 'লুপ শুরু হবে a থেকে, শেষ হবে b-তে।'], e:['You have finished the C Programming Adventure. Series are easy for you now.', 'C প্রোগ্রামিং অ্যাডভেঞ্চার তুমি শেষ করলে। ধারার যোগফল এখন তোমার কাছে সহজ।']}
]}
]});
}
