#!/usr/bin/env node
// Bundled into skills/plainvoice-it/scripts/check.mjs by the build script.
import { main } from '../cli';
import pack from '../packs/it';

main({ packs: [pack], fixed: 'it', prog: 'check.mjs' });
