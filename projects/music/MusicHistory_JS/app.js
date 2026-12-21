// Browser version of the Python listening-history project.
// The sample history is stored in sample-data.js so this works without a server.
let allData = SAMPLE_HISTORY;
let currentHeaders = [];
let currentRows = [];

function normalizeSong(song) {
    song = song.replaceAll(',', '');
    if (song.includes(' - ')) song = song.split(' - ', 2)[1];
    for (let tag of [' (', ' [']) {
        if (song.includes(tag)) song = song.split(tag, 1)[0];
    }
    return song.trim();
}

// Parse CSV with quoted fields, commas, and newlines (no packages needed).
function parseCSV(text) {
    let rows = [];
    let row = [];
    let field = '';
    let quoted = false;
    text = text.replace(/^\uFEFF/, '');
    for (let i = 0; i < text.length; i++) {
        let ch = text[i];
        if (ch === '"') {
            if (quoted && text[i + 1] === '"') { field += '"'; i++; }
            else quoted = !quoted;
        } else if (ch === ',' && !quoted) {
            row.push(field);
            field = '';
        } else if ((ch === '\n' || ch === '\r') && !quoted) {
            if (ch === '\r' && text[i + 1] === '\n') i++;
            row.push(field);
            if (row.some(value => value !== '')) rows.push(row);
            row = [];
            field = '';
        } else {
            field += ch;
        }
    }
    row.push(field);
    if (row.some(value => value !== '')) rows.push(row);
    return rows;
}

function loadCSV(text) {
    let lines = parseCSV(text);
    if (!lines.length) throw new Error('The CSV is empty.');
    let header = lines[0].map(value => value.trim().toLowerCase());
    let title = header.indexOf('title');
    let artist = header.indexOf('artistname');
    let time = header.indexOf('time');
    if (title < 0 || artist < 0 || time < 0) {
        throw new Error('CSV must contain Title, artistName, and Time columns.');
    }
    let data = [];
    for (let row of lines.slice(1)) {
        if (!row[time] || !/^\d{4}-\d{2}-\d{2}/.test(row[time])) continue;
        data.push([normalizeSong(row[title] || ''), (row[artist] || '').replaceAll(',', '').trim(), row[time].trim()]);
    }
    if (!data.length) throw new Error('No valid listening records were found.');
    return data;
}

function getFiltered() {
    let artist = document.getElementById('artist').value.trim().toLowerCase();
    let start = document.getElementById('start').value;
    let end = document.getElementById('end').value;
    return allData.filter(row => {
        let date = row[2].slice(0, 10);
        return row[1].toLowerCase().includes(artist) && (!start || date >= start) && (!end || date <= end);
    });
}

function countBy(rows, column, length) {
    let counts = new Map();
    for (let row of rows) {
        let name = length ? row[column].slice(0, length) : row[column];
        // Count case and spacing variations together, as in the original project.
        let key = name.toLowerCase().replaceAll(' ', '');
        if (counts.has(key)) counts.get(key)[1]++;
        else counts.set(key, [name, 1]);
    }
    return [...counts.values()].sort((a, b) => b[1] - a[1]);
}

function buildReport(filtered) {
    let report = document.getElementById('report').value;
    if (report === 'songs') return [['Song', 'Plays'], countBy(filtered, 0)];
    if (report === 'artists') return [['Artist', 'Plays'], countBy(filtered, 1)];
    if (report === 'activity') {
        let period = document.getElementById('period').value;
        let length = period === 'day' ? 10 : period === 'month' ? 7 : 4;
        return [['Date', 'Plays'], countBy(filtered, 2, length)];
    }
    return [['Song', 'Artist', 'Date/Time'], filtered];
}

function render() {
    let start = document.getElementById('start').value;
    let end = document.getElementById('end').value;
    if (start && end && start > end) {
        document.getElementById('status').textContent = 'Start date must be before end date.';
        return;
    }
    let filtered = getFiltered();
    [currentHeaders, currentRows] = buildReport(filtered);
    let head = document.getElementById('head');
    let body = document.getElementById('body');
    head.replaceChildren();
    body.replaceChildren();
    let headerRow = document.createElement('tr');
    for (let title of currentHeaders) {
        let cell = document.createElement('th');
        cell.textContent = title;
        headerRow.appendChild(cell);
    }
    head.appendChild(headerRow);
    let max = document.getElementById('report').value === 'records' ? 100 : 25;
    for (let row of currentRows.slice(0, max)) {
        let tr = document.createElement('tr');
        for (let value of row) {
            let td = document.createElement('td');
            td.textContent = value;
            tr.appendChild(td);
        }
        body.appendChild(tr);
    }
    document.getElementById('status').textContent =
        `${allData.length.toLocaleString()} records loaded | ${filtered.length.toLocaleString()} matches | ${currentRows.length.toLocaleString()} report rows`;
}

function escapeCSV(value) {
    let text = String(value);
    return '"' + text.replaceAll('"', '""') + '"';
}

function downloadReport() {
    let rows = [currentHeaders, ...currentRows];
    let csv = rows.map(row => row.map(escapeCSV).join(',')).join('\r\n');
    let blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
    let url = URL.createObjectURL(blob);
    let link = document.createElement('a');
    link.href = url;
    link.download = 'results.csv';
    link.click();
    URL.revokeObjectURL(url);
}

document.getElementById('history').addEventListener('change', async function () {
    let file = this.files[0];
    if (!file) return;
    try {
        let data = loadCSV(await file.text());
        allData = data;
        document.getElementById('source').textContent = 'Using: ' + file.name;
        render();
    } catch (error) {
        document.getElementById('source').textContent = error.message;
    }
});
document.getElementById('sample').addEventListener('click', function () {
    allData = SAMPLE_HISTORY;
    document.getElementById('history').value = '';
    document.getElementById('source').textContent = 'Using included sample history';
    render();
});
document.getElementById('analyze').addEventListener('click', render);
document.getElementById('reset').addEventListener('click', function () {
    for (let id of ['artist', 'start', 'end']) document.getElementById(id).value = '';
    document.getElementById('report').value = 'songs';
    document.getElementById('period').value = 'month';
    render();
});
document.getElementById('download').addEventListener('click', downloadReport);
render();
