import { ModalFormData, MessageFormData, ActionFormData } from "@minecraft/server-ui";
import { world, system } from "@minecraft/server";

const ticketValues = [0, 2, 4, 8, 16, 32, 64, 128, 256, 512];
const ticketPrices = [0, 1, 2, 4, 8, 16, 32, 64, 128, 256];

export function runSimpleCommand(cmd) {
    return world.getDimension("overworld").runCommand(cmd);
}

export function ticketMachineUI(player){
    let form = new ActionFormData();
    form.title("Ticket Machine");
    if (typeof world.getDynamicProperty("mtr_ticketbal_" + player.name) !== "number") {
	world.setDynamicProperty("mtr_ticketbal_" + player.name, 0);
    }
    form.button("Current Balance: $" + world.getDynamicProperty("mtr_ticketbal_" + player.name));
    form.button("Add $2 for 1 emerald", "textures/items/emerald");
    form.button("Add $4 for 2 emeralds", "textures/items/emerald");
    form.button("Add $8 for 4 emeralds", "textures/items/emerald");
    form.button("Add $16 for 8 emeralds", "textures/items/emerald");
    form.button("Add $32 for 16 emeralds", "textures/items/emerald");
    form.button("Add $64 for 32 emeralds", "textures/items/emerald");
    form.button("Add $128 for 64 emeralds", "textures/items/emerald");
    form.button("Add $256 for 128 emeralds", "textures/items/emerald");
    form.button("Add $512 for 256 emeralds", "textures/items/emerald");
    form.show(player).then(r => {
	if (r.selection >= 1) {
	    runSimpleCommand("clear " + player.name + " emerald 0 " + ticketPrices[r.selection]);
	    world.setDynamicProperty("mtr_ticketbal_" + player.name, world.getDynamicProperty("mtr_ticketbal_" + player.name) + ticketValues[r.selection]);
	    player.sendMessage("Added $" + ticketValues[r.selection] + " for " + ticketPrices[r.selection] + " emeralds");
	    player.dimension.runCommand("playsound random.orb " + player.name + " " + player.location.x + " " + player.location.y + " " + player.location.z + " 1 1");
	}
    });
}