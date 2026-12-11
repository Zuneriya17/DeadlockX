# DeadlockX

## Interactive Deadlock Detection & Recovery Simulator

DeadlockX is an interactive Operating Systems simulator that demonstrates deadlock detection and recovery in systems with multiple instances of resource types.

It allows users to configure processes and resources, execute the deadlock detection algorithm step by step, visualize resource allocation, and recover from deadlocks through process termination.

Live Demo

Website: https://deadlockx.vercel.app

### Problem Statement

Deadlocks are an important concept in Operating Systems. Understanding how processes compete for resources, enter deadlock states, and recover from them can be difficult through theory alone.

DeadlockX provides an interactive environment to visualize and understand these concepts through practical simulation.

### Features

* Manual Configuration: Configure the number of processes, resource types, resource instances, Allocation matrix, and Request matrix.
* Deadlock Detection: Detect deadlocked processes using the standard Deadlock Detection Algorithm.
* Resource Allocation Graph: Visualize processes, resources, allocations, and outstanding requests.
* Step-by-Step Execution: Observe the Work and Finish values as the algorithm executes.
* Deadlock Recovery: Terminate a selected deadlocked process, release its allocated resources, and rerun detection.
* Simulation Results: View whether the system is deadlocked and which processes can complete.

### Algorithm Used

DeadlockX implements the Deadlock Detection Algorithm for multiple instances of resource types.

The algorithm uses:

* Available: Number of available instances of each resource type.
* Allocation: Resources currently allocated to each process.
* Request: Additional resources currently requested by each process.
* Work: A temporary vector used during detection.
* Finish: Indicates whether a process can complete.

The algorithm repeatedly finds an unfinished process whose outstanding request can be satisfied by the available Work vector. It then assumes that process completes and releases its allocated resources.

Processes that remain unfinished after no further progress can be made are identified as deadlocked, excluding processes already marked as terminated.

### Technology Stack

* React
* Vite
* JavaScript
* Tailwind CSS
* Lucide React

Running Locally

Prerequisites

* Node.js
* npm

### Installation

1. Clone the repository:
    git clone https://github.com/Zuneriya17/DeadlockX.git
2. Open the project directory:
    cd DeadlockX
3. Install dependencies:
    npm install
4. Start the development server:
    npm run dev
5. Open the local URL displayed in the terminal.

Production Build

Run:

npm run build

The production files will be generated in the dist directory.

Project Links

* Live Application: https://deadlockx.vercel.app
* GitHub Repository: https://github.com/Zuneriya17/DeadlockX

### Project Purpose

This project was developed as an Operating Systems simulation project to provide a practical understanding of deadlock detection, resource allocation, process execution, and deadlock recovery.
Screenshots

Homepage

Simulator

Resource Allocation Graph

Learn
