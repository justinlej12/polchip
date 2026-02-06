import { LitElement, html, css } from 'lit';

/**
 * Now it's your turn. Here's what we need to try and do:
 * 1. Get you HTML from your card working in here 
 * 2. Get your CSS rescoped as needed to work here
 */

export class MyCard extends LitElement {

  static get tag() {
    return 'my-card';
  }

  constructor() {
    super();
    this.title = 'My Card';
    this.img = 'https://i.redd.it/vxpy8vjdb2xx.png';
    this.bg = 'grey';
    this.border = 'white';
  }

  static get styles() {
    return css`
    .card {
      max-width: 400px;
      background: grey;
      border: 8px dotted white;
      border-radius: 12px;
      margin: 16px;
      padding: 16px;
      display: inline-block;
    }

    img {
      width: 100%;
      height: 250px;
      object-fit: cover;
      border-radius: 8px;
      margin-bottom: 12px;
    }

    h2, p {
      color: white;
    }

    @media (max-width: 500px) {
      img {
        height: 160px;
      }
    }
  `;
  }

  render() {
    return html`
    <section class="card" style="background:${this.bg}; border-color:${this.border};">
      <img src="${this.img}" alt="" />
      <h2>${this.title}</h2>
      <p>
        The HackPSU Learning Lab provides hands-on experiences
        for students of all backgrounds.
      </p>
    </section>
  `;;
  }

  static get properties() {
    return {
      title: { type: String },
      img: { type: String },
      bg: { type: String },
      border: { type: String },
    };
  }
}

globalThis.customElements.define(MyCard.tag, MyCard);
