const book = document.querySelector('#book');
const query = document.querySelector('#query');
const reference = document.querySelector('#reference');
const pick = document.querySelector('#pick');
const books = [...new Set(verses.map(row => row[0]))];
const paths = ['1-ne','2-ne','jacob','enos','jarom','omni','w-of-m','mosiah',
    'alma','hel','3-ne','4-ne','morm','ether','moro'];
for (const name of books) book.add(new Option(name, name));

let current;
function drawVerse() {
    const term = query.value.trim().toLowerCase();
    const results = verses.filter(([name, , , text]) =>
        (!book.value || name === book.value) && text.toLowerCase().includes(term));
    const total = results.length;
    document.querySelector('#count').textContent =
        total.toLocaleString() + (total === 1 ? ' verse' : ' verses');
    pick.disabled = total < 2;
    reference.hidden = !total;
    const output = document.querySelector('#verse');
    if (!total) {
        output.textContent = 'No matches. Try another word or choose All books.';
        return;
    }
    const choices = total > 1 ? results.filter(row => row !== current) : results;
    current = choices[Math.floor(Math.random() * choices.length)];
    const [name, chapter, number, text] = current;
    output.textContent = text;
    reference.textContent = name + ' ' + chapter + ':' + number;
    const path = paths[books.indexOf(name)];
    reference.href = 'https://www.churchofjesuschrist.org/study/scriptures/bofm/' +
        path + '/' + chapter + '?lang=eng&id=p' + number + '#p' + number;
}

book.addEventListener('change', drawVerse);
query.addEventListener('input', drawVerse);
document.querySelector('#filters').addEventListener('submit', event => {
    event.preventDefault();
    drawVerse();
});
drawVerse();
