import data from '../badges.json' with {type: 'json'};

let inf = document.getElementById('inf');  

inf.innerHTML = 'n=' + data.length + '<br />∑score = ' + data.reduce((acc, item) => acc + item.score, 0)

for (let i = 0; i < data.length; i++) {
    let box = document.createElement('div');

    box.classList.add('item');

    console.log(data[i]);

    let title_box = document.createElement('div');

    let title = document.createElement('h2');
    title.innerHTML = data[i].emoji + ' ' + data[i].label;

    let text = document.createElement('p');
    text.innerHTML = data[i].description + '<br />Probability: ' + data[i].probability;

    title_box.append(title);

    box.append(title_box);

    box.append(text);

    let badge = document.createElement('p');
    badge.classList.add('badge');

    let score = document.createElement('p');
    score.classList.add('score');
    score.innerHTML = '+' + data[i].score.toLocaleString('en-us') + 'EP';

    let pr = parseFloat(data[i].probability) * 0.01;

    if (pr <= 0.00001) {
        box.classList.add('mythic');
        badge.innerHTML = 'Mythic';
        badge.classList.add('mythic_p');
    } else if (pr <= 0.0001) {
        box.classList.add('anomaly');
        badge.innerHTML = 'Anomaly';
        badge.classList.add('anomaly_p');
    } else if (pr <= 0.001) {
        box.classList.add('epic');
        badge.innerHTML = 'Epic';
        badge.classList.add('epic_p');
    } else if (pr <= 0.01) {
        box.classList.add('rare');
        badge.innerHTML = 'Rare';
        badge.classList.add('rare_p');
    } else if (pr <= 0.1) {
        box.classList.add('uncommon');
        badge.innerHTML = 'Uncommon';
        badge.classList.add('uncommon_p');
    } else {
        box.classList.add('common');
        badge.innerHTML = 'Common';
        badge.classList.add('common_p');
    }

    title_box.append(badge);

    title_box.append(score);

    document.getElementById('container').append(box);
}