import notifier  from 'node-notifier';

const notify  = () => {
    notifier.notify(
        {
            title: 'Pick Pilick',
            message: 'BOOOM!!!!',
            sound: true,
        }
    );
}

const main = () => {
    const inputTime = process.argv[2];

    if (!inputTime) {
        console.log('Отсутствуют входные данные');
        return;
    }

    const [, hoursStr, minutesStr, secondsStr] = inputTime.match(/(\d+h )?(\d+m )?(\d+s)?/);

    if (!hoursStr && !minutesStr && !secondsStr) {
        console.log('Ошибка во входных данных');
        return;
    }


    const hours = hoursStr ? parseInt(hoursStr) : 0;
    const minutes = minutesStr ? parseInt(minutesStr) : 0;
    const seconds = secondsStr ? parseInt(secondsStr) : 0;

    const timer = ((((hours * 60) + minutes) * 60) + seconds) * 1000;

    setTimeout(() => {
        notify();
    }, timer)
}

main();