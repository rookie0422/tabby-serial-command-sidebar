import { Injectable } from '@angular/core'
import { SettingsTabProvider } from 'tabby-settings'
import { CommandWorkbenchSettingsTabComponent } from './settingsTab.component'
import { CONFIG_KEY } from './config'

@Injectable()
export class CommandWorkbenchSettingsTabProvider extends SettingsTabProvider {
    id = CONFIG_KEY
    icon = 'table-columns'
    title = 'Command Workbench'
    prioritized = true

    getComponentType (): any {
        return CommandWorkbenchSettingsTabComponent
    }
}
