import { world, system } from "@minecraft/server";
world.afterEvents.worldInitialize.subscribe(() => {
    world.sendMessage("Script loaded");
});
import { isWithinArea, getBoundaryID, calculateFare } from "./libs.js";
import { dashboardUI } from "./ui/dashboard.js";
import { ticketMachineUI } from "./ui/blockui.js";

const doubleBlocksBottom = ["mtr:ticket_machine_bottom", "mtr:enquiry_processor_bottom", "mtr:ticket_processor_auto_bottom", "mtr:ticket_processor_entrance_bottom", "mtr:ticket_processor_exit_bottom", "mtr:ticket_barrier_entrance", "mtr:ticket_barrier_exit"];
const doubleBlocksTop = ["mtr:ticket_machine_top", "mtr:enquiry_processor_top", "mtr:ticket_processor_auto_top", "mtr:ticket_processor_entrance_top", "mtr:ticket_processor_exit_top", "mtr:ticket_barrier_top", "mtr:ticket_barrier_top"];

world.beforeEvents.worldInitialize.subscribe(data => {
    data.itemComponentRegistry.registerCustomComponent("mtr:use_railway_dashboard", {
        onUse: ({source: player, itemStack: item}) => {
            if(item.typeId == "mtr:railway_dashboard") dashboardUI(player, item)
        }
    });

    data.blockComponentRegistry.registerCustomComponent(
	"mtr:claim_interact",
	{
	    onPlayerInteract() {}
	}
    );
});

world.afterEvents.playerBreakBlock.subscribe((event) => {
  const block = event.block;
  const blockId = event.brokenBlockPermutation.type.id;
  if (doubleBlocksBottom.includes(blockId)) {
    const above = block.above();
    if (doubleBlocksTop.includes(above.typeId)) {
      above.setType("minecraft:air");
    }
  } else if (doubleBlocksTop.includes(blockId)) {
    const below = block.below();
    if (doubleBlocksBottom.includes(below.typeId)) {
      below.setType("minecraft:air");
    }
  }
});

world.afterEvents.playerPlaceBlock.subscribe((event) => {
  const { player, block } = event;
  if (doubleBlocksBottom.includes(block.typeId)) {
    const above = block.above();

    const yaw = player.getRotation().y;
    let direction = "north";
    if (yaw >= 45 && yaw < 135) direction = "east";
    else if (yaw >= 135 || yaw < -135) direction = "south";
    else if (yaw >= -135 && yaw < -45) direction = "west";

    //let cmd = "setblock " + above.location.x + " " + above.location.y + " " + above.location.z + " " + block.typeId.replace("_bottom", "_top") + "[\"minecraft:cardinal_direction\"=\"" + direction + "\"]";
    let cmd = "setblock " + above.location.x + " " + above.location.y + " " + above.location.z + " " + doubleBlocksTop[doubleBlocksBottom.indexOf(block.typeId)] + "[\"minecraft:cardinal_direction\"=\"" + direction + "\"]";
    player.dimension.runCommand(cmd);
  }
});

function enterStation(player) {
	if (world.getDynamicProperty("mtr_ticketbal_" + player.name) > 0) {

	if (getBoundaryID(player.location.x, player.location.z, "station")) {
	    world.setDynamicProperty("mtrentry_" + player.name, getBoundaryID(player.location.x, player.location.z, "station"));
	    player.dimension.runCommand("title " + player.name + " actionbar Entered " + world.getDynamicProperty("mtrs" + getBoundaryID(player.location.x, player.location.z, "station") + "_name") + " - Balance: $" + world.getDynamicProperty("mtr_ticketbal_" + player.name));
	    player.dimension.runCommand("playsound ticket_barrier_concessionary " + player.name + " " + player.location.x + " " + player.location.y + " " + player.location.z + " 1 1");
	} else {
	    player.dimension.runCommand("title " + player.name + " actionbar Player is not within a station");
	    player.dimension.runCommand("playsound ticket_barrier_fail " + player.name + " " + player.location.x + " " + player.location.y + " " + player.location.z + " 1 1");
	}

	} else {
	    player.sendMessage("Insufficient balance");
	    player.dimension.runCommand("playsound ticket_barrier_fail " + player.name + " " + player.location.x + " " + player.location.y + " " + player.location.z + " 1 1");
	}
}

function exitStation(player) {
	if (getBoundaryID(player.location.x, player.location.z, "station")) {
	    world.setDynamicProperty("mtr_ticketbal_" + player.name, world.getDynamicProperty("mtr_ticketbal_" + player.name) - calculateFare(world.getDynamicProperty("mtrentry_" + player.name), getBoundaryID(player.location.x, player.location.z, "station")));
	    player.dimension.runCommand("title " + player.name + " actionbar Exited " + world.getDynamicProperty("mtrs" + getBoundaryID(player.location.x, player.location.z, "station") + "_name") + " - Fare: $" + calculateFare(world.getDynamicProperty("mtrentry_" + player.name), getBoundaryID(player.location.x, player.location.z, "station")) + " - Balance: $" + world.getDynamicProperty("mtr_ticketbal_" + player.name));
	    world.setDynamicProperty("mtrentry_" + player.name, "");
	    player.dimension.runCommand("playsound ticket_barrier_concessionary " + player.name + " " + player.location.x + " " + player.location.y + " " + player.location.z + " 1 1");
	} else {
	    player.dimension.runCommand("title " + player.name + " actionbar Player is not within a station");
	    player.dimension.runCommand("playsound ticket_barrier_fail " + player.name + " " + player.location.x + " " + player.location.y + " " + player.location.z + " 1 1");
	}
}

world.afterEvents.playerInteractWithBlock.subscribe((event) => {
    const player = event.player;
    const block = event.block;

    if (block.typeId == "mtr:ticket_machine_bottom" || block.typeId == "mtr:ticket_machine_top") {
	ticketMachineUI(player);
    }

    if (block.typeId == "mtr:enquiry_processor_bottom" || block.typeId == "mtr:enquiry_processor_top") {
	player.dimension.runCommand("title " + player.name + " actionbar Balance: $" + world.getDynamicProperty("mtr_ticketbal_" + player.name));
	player.dimension.runCommand("playsound ticket_barrier " + player.name + " " + player.location.x + " " + player.location.y + " " + player.location.z + " 1 1");
    }

    if (block.typeId == "mtr:ticket_processor_entrance_bottom" || block.typeId == "mtr:ticket_processor_entrance_top") {
	enterStation(player);
    }

    if (block.typeId == "mtr:ticket_processor_exit_bottom" || block.typeId == "mtr:ticket_processor_exit_top") {
	exitStation(player);
    }

    if (block.typeId == "mtr:ticket_processor_auto_bottom" || block.typeId == "mtr:ticket_processor_auto_top") {
	if (world.getDynamicProperty("mtrentry_" + player.name)) {
	    exitStation(player);
	} else {
	    enterStation(player);
	}
    }
});
