import "./App.css";
import { useState } from "react";

export default function App() {

  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const suiLogo =
    "https://cdn-icons-png.flaticon.com/512/7016/7016538.png";

  const heroImg =
    "https://cdn-icons-png.flaticon.com/512/7016/7016538.png";

  const vaults = [
    {
      name: "Auto Yield Vault",
      apy: "12.4%",
      tvl: "$2.1M"
    },
    {
      name: "Stablecoin Vault",
      apy: "8.9%",
      tvl: "$5.4M"
    },
    {
      name: "SUI Growth Vault",
      apy: "15.7%",
      tvl: "$1.2M"
    }
  ];

  const connectWallet = () => {
    window.open(
      "https://wallet.sui.io/",
      "_blank"
    );
  };

  const launchApp = () => {
    document
      .getElementById("payments")
      .scrollIntoView({
        behavior:"smooth"
      });
  };

  const executePayment = () => {

    if(receiver.trim()==="" || amount.trim()===""){
      alert("Please enter all fields");
      return;
    }

    setSubmitted(true);

    setTimeout(()=>{
      alert(
        `Payment Sent Successfully ✅\n\nReceiver: ${receiver}\nAmount: ${amount} SUI`
      );
    },300);

  };

  const depositFunds = (vault) => {

    const amount = prompt(
      `Enter amount to deposit into ${vault}`
    );

    if(!amount){
      return;
    }

    alert(
      `${amount} deposited into ${vault} successfully 🚀`
    );

  };

  return (

    <div className="app">

      <div className="dashboard">

        {/* NAVBAR */}

        <div className="navbar">

          <div className="logo">

            <img
              src={suiLogo}
              alt=""
              className="logo-icon"
            />

            <div>
              <span>Sui</span>Flow
            </div>

          </div>

          <div className="nav-links">

            <a
              href="#payments"
              onClick={(e)=>{
                e.preventDefault();

                document
                  .getElementById("payments")
                  .scrollIntoView({
                    behavior:"smooth"
                  });
              }}
            >
              Payments
            </a>

            <a
              href="#vaults"
              onClick={(e)=>{
                e.preventDefault();

                document
                  .getElementById("vaults")
                  .scrollIntoView({
                    behavior:"smooth"
                  });
              }}
            >
              Vaults
            </a>

            <a
              href="#portfolio"
              onClick={(e)=>{
                e.preventDefault();

                document
                  .getElementById("portfolio")
                  .scrollIntoView({
                    behavior:"smooth"
                  });
              }}
            >
              Portfolio
            </a>

            <a
              href="/"
              onClick={(e)=>{
                e.preventDefault();

                window.open(
                  "https://docs.sui.io/",
                  "_blank"
                );
              }}
            >
              Docs
            </a>

          </div>

          <button
            className="wallet-btn"
            onClick={connectWallet}
          >
            💳 Connect Wallet
          </button>

        </div>

        {/* HERO */}

        <div className="hero-section">

          <div className="hero-left">

            <h1>
              Programmable Payments
              <br />
              on <span>Sui</span>
            </h1>

            <p>
              Smart financial automation powered by
              programmable transaction blocks,
              yield vaults, and DeFi integrations.
            </p>

            <button
              className="launch-btn"
              onClick={launchApp}
            >
              Launch App 🚀
            </button>

          </div>

          <div className="hero-right">

            <div className="salary-card">

              <h2>
                Live Smart Salary Stream
              </h2>

              <p>
                Monthly Salary:
                {" "}
                <span>$5000</span>
              </p>

              <div className="salary-stats">

                <div className="mini-box">
                  <h3>$3500</h3>
                  <span>Auto Invested</span>
                </div>

                <div className="mini-box">
                  <h3>12%</h3>
                  <span>Yield APY</span>
                </div>

              </div>

            </div>

            <img
              src={heroImg}
              alt=""
              className="hero-image"
            />

          </div>

        </div>

        {/* MIDDLE GRID */}

        <div
          className="middle-grid"
          id="payments"
        >

          {/* PAYMENT */}

          <div className="payment-card">

            <h3>
              Programmable Payment
            </h3>

            <p>
              Pay → Swap → Deposit into Yield Vault
            </p>

            <input
              type="text"
              placeholder="0x1234...abcd"
              value={receiver}
              onChange={(e)=>{
                setReceiver(
                  e.target.value
                );
              }}
            />

            <input
              type="number"
              placeholder="100"
              value={amount}
              onChange={(e)=>{
                setAmount(
                  e.target.value
                );
              }}
            />

            <button
              className="execute-btn"
              onClick={executePayment}
            >
              Execute PTB
            </button>

          </div>

          {/* PREVIEW */}

          <div className="preview-card">

            <h4>
              Transaction Preview
            </h4>

            <div className="success">
              ✅ Payment Sent
            </div>

            <div className="success">
              ✅ Swapped into SUI
            </div>

            <div className="success">
              ✅ Deposited into Vault
            </div>

            {
              submitted && (

                <div className="preview-data">

                  <p>
                    Receiver:
                    {" "}
                    {receiver}
                  </p>

                  <p>
                    Amount:
                    {" "}
                    {amount}
                    {" "}
                    SUI
                  </p>

                </div>

              )
            }

          </div>

          {/* VAULTS */}

          <div
            className="vault-section"
            id="vaults"
          >

            <div className="vault-header">

              <h3>
                Yield Vaults
              </h3>

              <span>
                View All →
              </span>

            </div>

            <div className="vault-grid">

              {
                vaults.map((vault,index)=>(

                  <div
                    className="vault-card"
                    key={index}
                  >

                    <h4>
                      {vault.name}
                    </h4>

                    <p>APY</p>

                    <h2>
                      {vault.apy}
                    </h2>

                    <p>TVL</p>

                    <h3>
                      {vault.tvl}
                    </h3>

                    <button
                      onClick={()=>{
                        depositFunds(
                          vault.name
                        );
                      }}
                    >
                      Deposit Funds
                    </button>

                  </div>

                ))
              }

            </div>

          </div>

        </div>

        {/* FLOW */}

        <div className="flow-section">

          <h3>
            PTB Transaction Flow
          </h3>

          <div className="flow-row">

            <div className="flow-box">
              User Payment
            </div>

            <div className="arrow">
              →
            </div>

            <div className="flow-box">
              Swap Assets
            </div>

            <div className="arrow">
              →
            </div>

            <div className="flow-box">
              Deposit to Vault
            </div>

            <div className="arrow">
              →
            </div>

            <div className="flow-box">
              Earn Yield
            </div>

          </div>

        </div>

        {/* PORTFOLIO */}

        <div
          className="portfolio"
          id="portfolio"
        >

          <h3>
            Portfolio Dashboard
          </h3>

          <div className="portfolio-grid">

            <div className="portfolio-card">

              <span>
                Total Balance
              </span>

              <h2 className="blue">
                $24,520
              </h2>

            </div>

            <div className="portfolio-card">

              <span>
                Invested Capital
              </span>

              <h2 className="green">
                $18,200
              </h2>

            </div>

            <div className="portfolio-card">

              <span>
                Total Yield Earned
              </span>

              <h2 className="yellow">
                $2,845
              </h2>

            </div>

          </div>

          <div className="footer">
            💧 Built on Sui Move + PTBs + DeFi Automation
          </div>

        </div>

      </div>

    </div>

  );

}