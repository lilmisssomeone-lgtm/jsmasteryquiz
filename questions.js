// questions.js
let questions = [
    {
        numb: 1,
        question: "What is the correct syntax for referring to an external script called 'xxx.js'?",
        answer: "<script src='xxx.js'>",
        options: [
            "&lt;script href='xxx.js'&gt;",
            "&lt;script name='xxx.js'&gt;",
            "&lt;script src='xxx.js'&gt;",
            "&lt;script file='xxx.js'&gt;"
        ]
    },
    {
        numb: 2,
        question: "How do you write 'Hello World' in an alert box?",
        answer: "alert('Hello World');",
        options: [
            "msgBox('Hello World');",
            "alertBox('Hello World');",
            "msg('Hello World');",
            "alert('Hello World');"
        ]
    },
    {
        numb: 3,
        question: "How do you create a function in JavaScript?",
        answer: "function myFunction()",
        options: [
            "function:myFunction()",
            "function = myFunction()",
            "function myFunction()",
            "create myFunction()"
        ]
    },
    {
        numb: 4,
        question: "How do you call a function named 'myFunction'?",
        answer: "myFunction()",
        options: [
            "call myFunction()",
            "call function myFunction()",
            "myFunction()",
            "read myFunction()"
        ]
    },
    {
        numb: 5,
        question: "How to write an IF statement in JavaScript?",
        answer: "if (i == 5)",
        options: [
            "if i = 5 then",
            "if i == 5 then",
            "if (i == 5)",
            "if i = 5"
        ]
    },
    {
        numb: 6,
        question: "How does a FOR loop start?",
        answer: "for (i = 0; i <= 5; i++)",
        options: [
            "for (i = 0; i <= 5; i++)",
            "for (i <= 5; i++)",
            "for i = 1 to 5",
            "for (i = 0; i <= 5)"
        ]
    },
    {
        numb: 7,
        question: "What is the correct way to write a JavaScript array?",
        answer: "var colors = ['red', 'green', 'blue']",
        options: [
            "var colors = 'red', 'green', 'blue'",
            "var colors = (1:'red', 2:'green', 3:'blue')",
            "var colors = 1 = ('red'), 2 = ('green')",
            "var colors = ['red', 'green', 'blue']"
        ]
    },
    {
        numb: 8,
        question: "Which event occurs when the user clicks on an HTML element?",
        answer: "onclick",
        options: [
            "onmouseclick",
            "onchange",
            "onclick",
            "onmouseover"
        ]
    },
    {
        numb: 9,
        question: "How do you declare a JavaScript variable?",
        answer: "var carName;",
        options: [
            "v carName;",
            "var carName;",
            "variable carName;",
            "carName = var;"
        ]
    },
    {
        numb: 10,
        question: "Which operator is used to assign a value to a variable?",
        answer: "=",
        options: [
            "*",
            "-",
            "x",
            "="
        ]
    },
    {
        numb: 11,
        question: "What will the following code return: Boolean(10 > 9)",
        answer: "true",
        options: [
            "false",
            "true",
            "NaN",
            "undefined"
        ]
    },
    {
        numb: 12,
        question: "Is JavaScript case-sensitive?",
        answer: "Yes",
        options: [
            "No",
            "Yes",
            "Only for variables",
            "Only for functions"
        ]
    },
    {
        numb: 13,
        question: "Which keyword is used to create a constant variable?",
        answer: "const",
        options: [
            "constant",
            "let",
            "var",
            "const"
        ]
    },
    {
        numb: 14,
        question: "Which method adds a new element to the end of an array?",
        answer: "push()",
        options: [
            "pop()",
            "shift()",
            "push()",
            "join()"
        ]
    },
    {
        numb: 15,
        question: "How do you round the number 7.25, to the nearest integer?",
        answer: "Math.round(7.25)",
        options: [
            "Math.rnd(7.25)",
            "round(7.25)",
            "Math.round(7.25)",
            "rnd(7.25)"
        ]
    },
    {
        numb: 16,
        question: "How do you find the number with the highest value of x and y?",
        answer: "Math.max(x, y)",
        options: [
            "Math.max(x, y)",
            "top(x, y)",
            "ceil(x, y)",
            "Math.ceil(x, y)"
        ]
    },
    {
        numb: 17,
        question: "Which JavaScript label catches all errors?",
        answer: "catch",
        options: [
            "try",
            "catch",
            "error",
            "throw"
        ]
    },
    {
        numb: 18,
        question: "Which array method removes the last element?",
        answer: "pop()",
        options: [
            "push()",
            "shift()",
            "pop()",
            "splice()"
        ]
    },
    {
        numb: 19,
        question: "How do you open a new window in JavaScript?",
        answer: "window.open()",
        options: [
            "window.open()",
            "open.window()",
            "new.window()",
            "window.new()"
        ]
    },
    {
        numb: 20,
        question: "Which keyword refers to the current object?",
        answer: "this",
        options: [
            "self",
            "object",
            "current",
            "this"
        ]
    },
    {
        numb: 21,
        question: "What is the result of '5' + 5 in JavaScript?",
        answer: "55",
        options: [
            "10",
            "55",
            "Error",
            "undefined"
        ]
    },
    {
        numb: 22,
        question: "Which method converts a JSON string into a JavaScript object?",
        answer: "JSON.parse()",
        options: [
            "JSON.stringify()",
            "JSON.object()",
            "JSON.parse()",
            "JSON.convert()"
        ]
    },
    {
        numb: 23,
        question: "What is the result of '5' - 5?",
        answer: "0",
        options: [
            "0",
            "55",
            "NaN",
            "Error"
        ]
    },
    {
        numb: 24,
        question: "Which of the following is not a reserved word in JavaScript?",
        answer: "program",
        options: [
            "interface",
            "throws",
            "program",
            "short"
        ]
    },
    {
        numb: 25,
        question: "How do you find the length of a string?",
        answer: "length",
        options: [
            "size()",
            "count",
            "length",
            "index"
        ]
    },
    {
        numb: 26,
        question: "Which built-in method returns the character at a specified index?",
        answer: "charAt()",
        options: [
            "characterAt()",
            "charAt()",
            "getChar()",
            "None of the above"
        ]
    },
    {
        numb: 27,
        question: "Which method joins two or more arrays?",
        answer: "concat()",
        options: [
            "join()",
            "concat()",
            "merge()",
            "add()"
        ]
    },
    {
        numb: 28,
        question: "Which symbol is used for multi-line comments?",
        answer: "/* */",
        options: [
            "//",
            "",
            "/* */",
            "** **"
        ]
    },
    {
        numb: 29,
        question: "What is the result of typeof NaN?",
        answer: "number",
        options: [
            "number",
            "string",
            "NaN",
            "undefined"
        ]
    },
    {
        numb: 30,
        question: "Which function is used to parse a string to an integer?",
        answer: "parseInt()",
        options: [
            "Integer.parse()",
            "parse()",
            "parseInt()",
            "parseInteger()"
        ]
    },
    {
        numb: 31,
        question: "What does the '===' operator check for?",
        answer: "Equality of value and type",
        options: [
            "Equality of value only",
            "Equality of type only",
            "Equality of value and type",
            "Assignment"
        ]
    },
    {
        numb: 32,
        question: "Which statement is used to stop a loop?",
        answer: "break",
        options: [
            "stop",
            "exit",
            "break",
            "halt"
        ]
    },
    {
        numb: 33,
        question: "Which loop is guaranteed to execute at least once?",
        answer: "do...while",
        options: [
            "for",
            "while",
            "do...while",
            "None"
        ]
    },
    {
        numb: 34,
        question: "Which property returns the name of the host?",
        answer: "location.hostname",
        options: [
            "window.host",
            "location.hostname",
            "location.host",
            "browser.host"
        ]
    },
    {
        numb: 35,
        question: "Which function executes a function after a specified number of milliseconds?",
        answer: "setTimeout()",
        options: [
            "setInterval()",
            "setTimer()",
            "setTimeout()",
            "wait()"
        ]
    },
    {
        numb: 36,
        question: "How do you get the cookie in JavaScript?",
        answer: "document.cookie",
        options: [
            "window.cookie",
            "browser.cookie",
            "document.cookie",
            "get.cookie"
        ]
    },
    {
        numb: 37,
        question: "Which method returns the numeric value of a date as number of milliseconds since Jan 1, 1970?",
        answer: "getTime()",
        options: [
            "getDate()",
            "getTime()",
            "getMilliseconds()",
            "now()"
        ]
    },
    {
        numb: 38,
        question: "Which method removes the first element of an array?",
        answer: "shift()",
        options: [
            "unshift()",
            "pop()",
            "shift()",
            "slice()"
        ]
    },
    {
        numb: 39,
        question: "What will be the output of: console.log(typeof null)?",
        answer: "object",
        options: [
            "null",
            "undefined",
            "object",
            "string"
        ]
    },
    {
        numb: 40,
        question: "Which object is the top-level object in a browser?",
        answer: "window",
        options: [
            "document",
            "window",
            "navigator",
            "screen"
        ]
    },
    {
        numb: 41,
        question: "Which method displays a dialog box with a message and an OK button?",
        answer: "alert()",
        options: [
            "confirm()",
            "prompt()",
            "alert()",
            "show()"
        ]
    },
    {
        numb: 42,
        question: "Which property is used to check if a checkbox is checked?",
        answer: "checked",
        options: [
            "on",
            "value",
            "checked",
            "status"
        ]
    },
    {
        numb: 43,
        question: "Which operator is used to check for inequality?",
        answer: "!=",
        options: [
            "<>",
            "!=",
            "==",
            "not"
        ]
    },
    {
        numb: 44,
        question: "Which method is used to remove an attribute from an element?",
        answer: "removeAttribute()",
        options: [
            "deleteAttribute()",
            "removeAttribute()",
            "clearAttribute()",
            "None"
        ]
    },
    {
        numb: 45,
        question: "Which event fires when a form is submitted?",
        answer: "onsubmit",
        options: [
            "onclick",
            "onform",
            "onsubmit",
            "onsend"
        ]
    },
    {
        numb: 46,
        question: "What is the value of an uninitialized variable?",
        answer: "undefined",
        options: [
            "null",
            "0",
            "undefined",
            "NaN"
        ]
    },
    {
        numb: 47,
        question: "Which keyword is used to skip the current iteration of a loop?",
        answer: "continue",
        options: [
            "skip",
            "break",
            "continue",
            "next"
        ]
    },
    {
        numb: 48,
        question: "Which method is used to sort an array?",
        answer: "sort()",
        options: [
            "order()",
            "sort()",
            "arrange()",
            "align()"
        ]
    },
    {
        numb: 49,
        question: "How do you get the number of items in an array?",
        answer: "length",
        options: [
            "count()",
            "size",
            "length",
            "total"
        ]
    },
    {
        numb: 50,
        question: "Which function is used to check if a value is not a number?",
        answer: "isNaN()",
        options: [
            "isNotNumber()",
            "isNaN()",
            "checkNaN()",
            "NaN()"
        ]
    }
];