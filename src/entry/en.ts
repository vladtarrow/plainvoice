#!/usr/bin/env node
// Bundled into skills/plainvoice-en/scripts/check.mjs by the build script.
import { main } from '../cli';
import pack from '../packs/en';

main({ packs: [pack], fixed: 'en', prog: 'check.mjs' });
