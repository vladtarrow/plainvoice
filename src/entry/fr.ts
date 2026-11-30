#!/usr/bin/env node
// Bundled into skills/plainvoice-fr/scripts/check.mjs by the build script.
import { main } from '../cli';
import pack from '../packs/fr';

main({ packs: [pack], fixed: 'fr', prog: 'check.mjs' });
