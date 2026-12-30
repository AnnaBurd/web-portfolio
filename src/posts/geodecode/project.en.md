---
title: "GeoDecode: Well-Log Correlation with ML"
introduction: "Windows app that automates well-log correlation with LightGBM and dynamic time warping, and predicts reservoir properties with a physics-informed neural network."
summary: "Windows app that automates well-log correlation with LightGBM and dynamic time warping, and predicts reservoir properties with a physics-informed neural network."
seoTitle: "GeoDecode: Automated Well-Log Correlation with ML"
seoDescription: "Windows app that automates well-log correlation with LightGBM and dynamic time warping, and predicts reservoir properties with a neural network."
mainTag: side project
tags:
  - Python
  - PyQt5
  - LightGBM
  - PyTorch
  - Geoscience
---

## Goals and Requirements

Well-log correlation traces the same geological layer through every well in a field. Geology is too complex for existing tools to do this fully automatically, so geologists still pick most markers by hand, one well at a time. The goal was an app that automates it: markers picked on a reference well are carried to every other well, each with a confidence score.

The starting point was a desktop prototype that loaded, cleaned and analyzed the logs of one well, and two research scripts: one fused the logs into a single correlation curve with LightGBM, the other predicted reservoir properties with a physics-informed neural network. I turned them into one tool that geologists run on their own.

Initial requirements:

- Run both models from the app, on the wells and depth intervals the geologist picks, with no command line
- Show results on a correlation panel a geologist can read, with depth tracks side by side and markers joined across wells
- Say how sure each automatic pick is
- Ship as a Windows program that runs on a machine without Python

## What It Does

### Data preparation

Import, Conditioning and DTALOG come from the prototype. I added a way to import a whole folder of LAS files at once.

- Import loads LAS files into a well database
- Conditioning removes spikes, smooths curves and fills gaps
- DTALOG (Depositional Trend Analysis) fits an autoregressive model to a log and plots its prediction error, so changes in the depositional trend stand out

### ALC: automatic log correlation

The geologist picks a reference well and clicks the marker depths on it or types them in. LightGBM combines GR, NPHI, DT and LLD into one consensus curve (LZ) for every well, and dynamic time warping maps each marker from the reference well to the others. Markers appear well by well, each with a confidence score.

![ALC correlation panel](/images/work/geodecode/alc.mp4 "Reference well DEMO-1 on the left. Each well shows GR, LLD and the LZ consensus curve. Green lines join the same marker across wells, with confidence in percent")

Leveling the wells on one marker shows how layer thickness changes across the field.

![wells leveled on a marker](/images/work/geodecode/level.mp4 "The same wells leveled on marker M02")

### PIN: petrophysical interpretation

PIN predicts shale volume (Vsh), porosity (Por) and water saturation (Sw) at every depth of every well. Its inputs are four logs: LLD, NPHI, DT and GR normalized per well. The model is a small multi-task residual network. Its training loss also penalizes predictions that break petrophysical relations, such as the Indonesia saturation equation and the Clavier relation between shale volume and GR, so the results stay physically plausible.

![PIN interpretation](/images/work/geodecode/pin.mp4 "Predicted Vsh, porosity and Sw for each well, with the ALC markers carried over. The table gives net reservoir and net pay")

## Tech Stack

| Tool                                                                                                                                                  | What it does                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=fff&style=flat-square)](https://www.python.org/)                          | The app and both model workers                                               |
| [![PyQt5](https://img.shields.io/badge/PyQt5-41CD52?logo=qt&logoColor=fff&style=flat-square)](https://www.riverbankcomputing.com/software/pyqt/)      | Desktop interface, and the worker processes run through QProcess             |
| [![Matplotlib](https://img.shields.io/badge/Matplotlib-11557C?style=flat-square)](https://matplotlib.org/)                                            | Interactive correlation and interpretation panels                            |
| [![pandas / NumPy](https://img.shields.io/badge/pandas%20%2F%20NumPy-150458?logo=pandas&logoColor=fff&style=flat-square)](https://pandas.pydata.org/) | Log data and the vectorized feature calculations                             |
| [![lasio](https://img.shields.io/badge/lasio-555?style=flat-square)](https://github.com/kinverarity1/lasio)                                           | Reading and writing LAS well-log files                                       |
| [![LightGBM](https://img.shields.io/badge/LightGBM-555?style=flat-square)](https://lightgbm.readthedocs.io/)                                          | Consensus curve for correlation                                              |
| [![dtw-python](https://img.shields.io/badge/dtw--python-555?style=flat-square)](https://dynamictimewarping.github.io/)                                | Dynamic time warping that maps markers from the reference well to the others |
| [![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?logo=pytorch&logoColor=fff&style=flat-square)](https://pytorch.org/)                          | Physics-informed network for shale volume, porosity and water saturation     |
| [![PyInstaller](https://img.shields.io/badge/PyInstaller-555?style=flat-square)](https://pyinstaller.org/)                                            | One-folder Windows build with the app and both workers frozen as executables |

The code is private because the app was built around a company's well data.

## Challenges and Solutions

> Challenge 1: Heavy models in a desktop app

Both models are too heavy to run inside the interface, so each one runs as a separate worker process that reports its progress, and the interface stays responsive. The correlation itself was slow: a two-well run took 133 seconds, most of it spent on a rolling entropy computed through a Python callback. Vectorizing it and caching parsed LAS files cut the run to 24 seconds with the same results. Alignments now run in parallel, as many as fit in free memory, and the panel caches curves, so panning no longer rereads data from disk.

> Challenge 2: How much to trust an automatic pick

A marker on the panel looks certain even when the model is guessing. Each pick therefore gets a confidence score based on how well the forward and backward warping paths agree at that depth, and its line is colored to match: green, amber, or dashed red for a weak match.

## Key Takeaways 🍬

### Results Achieved

Automatic well correlation has long been the territory of commercial geoscience suites with licenses costing tens to hundreds of thousands of dollars a year. GeoDecode shows that one developer who knows the domain can now build such a tool around a team's own workflow: it took me about a month in the summer of 2026, and the team received a Windows build with both models built in.
