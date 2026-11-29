import { Command } from 'commander';

const program = new Command()
  .name('rupanova')
  .description('Copy Rupanova React Native components into your app.')
  .version('0.0.0');

program
  .command('init')
  .description('Set up Rupanova in an Expo app')
  .action(() => {
    console.log('rupanova init is coming in Phase 1.');
  });

program
  .command('add')
  .description('Copy components into your app')
  .argument('<names...>', 'registry item names')
  .action((names: string[]) => {
    console.log(`rupanova add ${names.join(' ')} is coming in Phase 1.`);
  });

program.parse();
