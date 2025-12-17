import React, { Component } from 'react';

class Content extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isStyle1: false,
            isStyle2: false
        };
    }

    // Методи для зміни кольорів (як у Лаб 4)
    toggleStyle1 = () => {
        this.setState({ isStyle1: !this.state.isStyle1 });
    };

    toggleStyle2 = () => {
        this.setState({ isStyle2: !this.state.isStyle2 });
    };

    render() {
        const style1 = {
            backgroundColor: this.state.isStyle1 ? '#457b9d' : 'transparent',
            color: this.state.isStyle1 ? 'white' : 'black',
            cursor: 'pointer'
        };

        const style2 = {
            backgroundColor: this.state.isStyle2 ? '#e63946' : 'transparent',
            color: this.state.isStyle2 ? 'white' : 'black',
            cursor: 'pointer'
        };

        return (
            <main style={{ padding: '20px' }}>
                <p><strong>Дата та місце народження:</strong> 26 лютого 2006 року, м. Камінь-Каширський</p>
                <p><strong>Освіта:</strong> НТУУ «КПІ», м. Київ</p>

                <h3>Мої хобі:</h3>
                <ul>
                    <li>Відеоігри</li>
                    <li>Футбол</li>
                    <li>Кінематограф</li>
                </ul>

                <h3>Улюблені фільми:</h3>
                {/* Елемент №1 для кліку */}
                <ol onClick={this.toggleStyle1} style={style1}>
                    <li>"Темний лицар" (2008)</li>
                    <li>"Бійцівський клуб" (1999)</li>
                    <li>"Відступники" (2006)</li>
                </ol>

                {/* Елемент №2 для кліку */}
                <h3 onClick={this.toggleStyle2} style={style2}>
                    Улюблене місто (Львів)
                </h3>
                <p>
                    Найбільше мені подобається місто Львів. Це місто з неповторною атмосферою, 
                    старовинною архітектурою та класними пабами.
                </p>
            </main>
        );
    }
}

export default Content;