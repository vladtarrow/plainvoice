#!/usr/bin/env node
// Bundled into skills/plainvoice-zh/scripts/check.mjs by the build script.
import { main } from '../cli';
import pack from '../packs/zh';

main({ packs: [pack], fixed: 'zh', prog: 'check.mjs' });
