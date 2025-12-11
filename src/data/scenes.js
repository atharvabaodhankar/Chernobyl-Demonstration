import { Zap, Wind, Shield, Atom, AlertTriangle } from 'lucide-react';

export const scenes = [
  {
    title: "Welcome to the RBMK",
    subtitle: "Reaktor Bolshoy Moshchnosti Kanalnyy",
    description: "A Soviet-designed nuclear reactor that powered cities and changed history. Let's explore how it works.",
    icon: Atom
  },
  {
    title: "The Heart: Uranium Fuel",
    subtitle: "Where it all begins",
    description: "Deep inside, uranium-235 atoms split apart in nuclear fission, releasing enormous energy and fast neutrons.",
    icon: Zap
  },
  {
    title: "The Moderator: Graphite",
    subtitle: "Slowing down for success",
    description: "1,700 tons of graphite blocks slow down fast neutrons. Slower neutrons are much better at causing more fission.",
    icon: Shield
  },
  {
    title: "The Coolant: Water",
    subtitle: "Capturing the heat",
    description: "Water flows through 1,600 pressure tubes, absorbing heat from the fuel and turning into steam.",
    icon: Wind
  },
  {
    title: "Power Generation",
    subtitle: "From core to grid",
    description: "Superheated steam drives massive turbines, generating 3,200 MW of electricity—enough to power a million homes.",
    icon: Zap
  },
  {
    title: "Control Rods",
    subtitle: "The conductor's baton",
    description: "211 boron carbide rods absorb neutrons to control the reaction. Insert them to slow down, withdraw to speed up.",
    icon: Shield
  },
  {
    title: "The Complete System",
    subtitle: "A delicate balance",
    description: "Fuel creates neutrons. Graphite slows them. Water cools the reaction. Control rods maintain equilibrium.",
    icon: Atom
  },
  {
    title: "April 26, 1986",
    subtitle: "When everything went wrong",
    description: "Now witness what happened when this delicate balance was broken...",
    icon: AlertTriangle
  }
];