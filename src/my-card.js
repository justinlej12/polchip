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
  this.img = '';
  this.fancy = false;
}

static get properties() {
  return {
    title: { type: String },
    img: { type: String },
    fancy: { type: Boolean, reflect: true }
  };
}

static get styles() {
  return css`
    :host {
      --my-card-bg: #666;
      --my-card-border: #fff;
      display: inline-block;
    }

    :host([fancy]) {
      --my-card-bg: pink;
      --my-card-border: gold;
    }

    .card {
      max-width: 400px;
      background: var(--my-card-bg);
      border: 6px solid var(--my-card-border);
      border-radius: 12px;
      margin: 16px;
      padding: 16px;
      color: white;
      box-shadow: 4px 4px 10px rgba(0,0,0,0.3);
    }

    img {
      width: 100%;
      height: 250px;
      object-fit: cover;
      border-radius: 8px;
      margin-bottom: 12px;
    }

    h2 {
      margin: 8px 0;
    }

    details summary {
      cursor: pointer;
      font-size: 18px;
      padding: 8px 0;
      text-align: left;
    }

    details[open] summary {
      font-weight: bold;
    }

    details div {
      border: 2px solid black;
      padding: 8px;
      height: 80px;
      overflow: auto;
      background: rgba(0,0,0,0.15);
    }

    @media (max-width: 500px) {
      img {
        height: 160px;
      }
    }
  `;
}

openChanged(e) {
  console.log(e);
  if (e.target.getAttribute('open') !== null) {
    this.fancy = true;
  }
  else {
    this.fancy = false;
  }
}

render() {
  return html`
    <section class="card">
      ${this.img ? html`<img src="${this.img}" alt="" />` : ''}
      <h2>${this.title}</h2>
      <details ?open="${this.fancy}" @toggle="${this.openChanged}">
        <summary>Description</summary>
        <div><slot></slot></div>
      </details>
    </section>
  `;
}
}

customElements.define(MyCard.tag, MyCard);