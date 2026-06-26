import { Injectable } from '@angular/core'
import { SettingsTabProvider } from 'tabby-settings'
import { CommandWorkbenchSettingsTabComponent } from './settingsTab.component'
import { CONFIG_KEY } from './config'
import { SIDEBAR_ICON } from './icons'

@Injectable()
export class CommandWorkbenchSettingsTabProvider extends SettingsTabProvider {
    id = CONFIG_KEY
    icon = SIDEBAR_ICON
    title = 'Command Workbench'

    getComponentType (): any {
        return CommandWorkbenchSettingsTabComponent
    }
}
