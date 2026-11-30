#!/usr/bin/env node
// Bundled into skills/plainvoice-pt/scripts/check.mjs by the build script.
import { main } from '../cli';
import pack from '../packs/pt';

main({ packs: [pack], fixed: 'pt', prog: 'check.mjs' });
