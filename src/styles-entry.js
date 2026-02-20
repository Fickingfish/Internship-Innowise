// Early styles injection entry point.
// This file is bundled separately and injected in <head> to prevent FOUC.
import { injectStyles } from './styles.js';

injectStyles();