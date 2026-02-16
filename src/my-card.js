import { LitElement, html, css } from 'lit';

export class MyCard extends LitElement {
  static get tag() {
    return 'my-card';
  }

  constructor() {
    super();
    this.title = 'My Card';
    this.img = '';
    this.fancy = false;
    this.bg = 'gray';
  }

  static get properties() {
    return {
      title: { type: String },
      img: { type: String },
      fancy: { type: Boolean, reflect: true },
      bg: { type: String }
    };
  }

  static get styles() {
    return css`
      :host {
        --my-card-bg: gray;
        --my-card-border: white;
        display: inline-block;
      }

      :host([bg="red"]) { --my-card-bg: red; }
      :host([bg="blue"]) { --my-card-bg: blue; }
      :host([bg="yellow"]) { --my-card-bg: goldenrod; }
      :host([bg="green"]) { --my-card-bg: green; }
      :host([bg="orange"]) { --my-card-bg: orange; }

      :host([fancy]) {
        --my-card-bg: gold;
        --my-card-border: purple;
      }

      .card {
        width: 350px;
        height: 450px;
        background: var(--my-card-bg);
        border: 6px dotted var(--my-card-border);
        border-radius: 12px;
        margin: 16px;
        padding: 16px;
        color: black;
        box-shadow: 4px 4px 10px rgba(0,0,0,0.3);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      img {
        width: 100%;
        height: 250px;
        object-fit: cover;
        border-radius: 8px;
        margin-bottom: 12px;
      }

      details summary {
        cursor: pointer;
        font-size: 18px;
        padding: 8px 0;
      }

      details div {
        border: 2px solid black;
        padding: 8px;
        height: 80px;
        overflow: auto;
        background: rgba(0,0,0,0.15);
      }
      
      ::slotted(a) {
        display: inline-block;
        margin-top: 10px;
        padding: 10px 16px;
        background: black;
        color: white;
        text-decoration: none;
        font-weight: bold;
        border-radius: 20px;
        text-align: center;
        transition: transform 0.2s, background 0.2s;
      }

      ::slotted(a:hover) {
        background: purple;
        transform: scale(1.05);
      }
    `;
  }

  openChanged(e) {
    this.fancy = e.target.hasAttribute('open');
  }

  render() {
    return html`
      <section class="card">
        ${this.img ? html`<img src="${this.img}" alt="" />` : ''}
        <h2>${this.title}</h2>
        <details ?open="${this.fancy}" @toggle="${this.openChanged}">
          <summary>Description</summary>
          <div>
            <slot></slot>
          </div>
        </details>
      </section>
    `;
  }
}

customElements.define(MyCard.tag, MyCard);
