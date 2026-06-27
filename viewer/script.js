import data from '../badges.json' with {type: 'json'};


for (let i = 0; i < data.length; i++) {
    let box = document.createElement('div');

    box.classList.add('item');

    console.log(data[i]);

    let title = document.createElement('h2');
    title.innerHTML = data[i].emoji + ' ' + data[i].label;

    let text = document.createElement('p');
    text.innerHTML = data[i].description + '<br />Score: ' + data[i].score + '<br />Probability: ' + data[i].probability;

    box.append(title);
    box.append(text);

    document.getElementById('container').append(box);
}