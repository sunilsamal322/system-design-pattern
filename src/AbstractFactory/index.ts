// Interface
interface Button {
  render(): void;
}

interface Checkbox {
  render(): void;
}

// Concrete Implementations
class WindowsButton implements Button {
  render(): void {
    console.log("Rendering a Windows button.");
  }
}

class MacOSButton implements Button {
  render(): void {
    console.log("Rendering a MacOS button.");
  }
}

class WindowsCheckbox implements Checkbox {
  render(): void {
    console.log("Rendering a Windows checkbox.");
  }
}

class MacOSCheckbox implements Checkbox {
  render(): void {
    console.log("Rendering a MacOS checkbox.");
  }
}

// Abstract factory
interface GUIFactory {
  createButton(): Button;
  createCheckBox(): Checkbox;
}

class WindowsFactory implements GUIFactory {
  createButton(): Button {
    return new WindowsButton();
  }

  createCheckBox(): Checkbox {
    return new WindowsCheckbox();
  }
}

class MacOSFactory implements GUIFactory {
  createButton(): Button {
    return new MacOSButton();
  }

  createCheckBox(): Checkbox {
    return new MacOSCheckbox();
  }
}

// Clinet Code
class Application {
  private button: Button;
  private checkbox: Checkbox;

  constructor(factory: GUIFactory) {
    this.button = factory.createButton();
    this.checkbox = factory.createCheckBox();
  }

  renderUI(): void {
    this.button.render();
    this.checkbox.render();
  }
}

// Usage
function main() {
  const osType = "Windows"; // This could be determined dynamically

  let factory: GUIFactory;

  if (osType === "Windows") {
    factory = new WindowsFactory();
  } else {
    factory = new MacOSFactory();
  }

  const app = new Application(factory);
  app.renderUI();
}

main();
