// ------------------ IMPORTS ------------------
import React, { Component } from "react";
import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";

import Navigation from "./components/Navigation/Navigation";
import Signin from "./components/Signin/Signin.js";
import Register from "./components/Register/Register.js";
import Logo from "./components/Logo/Logo";
import Rank from "./components/Rank/Rank";
import ImageLinkForm from "./components/ImageLinkForm/ImageLinkForm";
import FaceRecognition from "./components/FaceRecognition/FaceRecognition";

import "./App.css";

// ------------------ PARTICLES OPTIONS ------------------
const particlesOptions = {
  background: { color: { value: "transparent" } },
  particles: {
    number: { value: 300, density: { enable: true, area: 800 } },
    color: { value: "#ffffff" },
    links: { enable: true, color: "#ffffff", distance: 150, opacity: 0.4, width: 1 },
    move: { enable: true, speed: 2 },
    size: { value: 3, random: true },
    opacity: { value: 0.5 },
  },
};

// ------------------ APP COMPONENT ------------------
class App extends Component {
  constructor() {
    super();
    this.state = {
      input: "",
      imageUrl: "",
      box: {},
      init: false,
      route: "Signin",
      isSignedIn: false,
    };
  }

  // ------------------ PARTICLES INIT ------------------
  async componentDidMount() {
    await loadFull(window.tsParticles || {});
    this.setState({ init: true });
  }

  // ------------------ CALCULATE FACE LOCATION ------------------
calculateFaceLocation = (faces) => {
  if (!Array.isArray(faces) || faces.length === 0) return {};

  const face = faces[0];
  if (!face?.box) return {};

  const image = document.getElementById("inputimage");
  if (!image) return {};

  const width = image.width;
  const height = image.height;

  return {
    leftCol: face.box.xmin * width,
    topRow: face.box.ymin * height,
    width: (face.box.xmax - face.box.xmin) * width,
    height: (face.box.ymax - face.box.ymin) * height,
  };
};


  // ------------------ DISPLAY FACE BOX ------------------
  displayFaceBox = (box) => {
    this.setState({ box });
  };

  // ------------------ INPUT CHANGE ------------------
  onInputChange = (event) => {
    this.setState({ input: event.target.value });
  };

  // ------------------ BUTTON SUBMIT ------------------
  onButtonSubmit = () => {
    this.setState({ imageUrl: this.state.input });

    fetch("http://localhost:5000/face-detect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl: this.state.input }),
    })
      .then((res) => res.json())
      .then((data) => {
        const box = this.calculateFaceLocation(data);
        this.displayFaceBox(box);
      })
      .catch((err) => console.log("Error fetching from backend:", err));
  };

  // ------------------ ROUTE CHANGE ------------------
  onRouteChange = (route) => {
    if (route === "Signout") {
      this.setState({ isSignedIn: false });
    } else if (route === "home") {
      this.setState({ isSignedIn: true });
    }
    this.setState({ route: route });
  };

  // ------------------ RENDER ------------------
  render() {
    const { imageUrl, box, init, isSignedIn, route } = this.state;
    return (
      <div className="App">
        {init && <Particles id="tsparticles" options={particlesOptions} className="particles" />}

        <Navigation isSignedIn={isSignedIn} onRouteChange={this.onRouteChange} />
        {route === "home" ? (
          <div>
            <Logo />
            <Rank />
            <ImageLinkForm
              onInputChange={this.onInputChange}
              onButtonSubmit={this.onButtonSubmit}
            />
            <FaceRecognition box={box} imageUrl={imageUrl} />
          </div>
        ) : route === "Signin" ? (
          <Signin onRouteChange={this.onRouteChange} />
        ) : (
          <Register onRouteChange={this.onRouteChange} />
        )}
      </div>
    );
  }
}

export default App;
