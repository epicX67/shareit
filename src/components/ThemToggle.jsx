import { Switch } from "@heroui/react";
import { Moon, Sun } from "@gravity-ui/icons";

export default function ThemeToggle() {

    const check = {
        off: Moon,
        on: Sun,
        selectedControlClass: "",
    }

    return (
        <div className="theme_button">
            <Switch key="check" defaultSelected size="lg">
                {({ isSelected }) => (
                    <>
                        <Switch.Control onClick={() => {
                            document.documentElement.classList.toggle("dark")
                        }} className={isSelected ? check.selectedControlClass : ""}>
                            <Switch.Thumb>
                                <Switch.Icon>
                                    {isSelected ? (
                                        <check.on className="size-3 text-inherit opacity-100" />
                                    ) : (
                                        <check.off className="size-3 text-inherit opacity-70" />
                                    )}
                                </Switch.Icon>
                            </Switch.Thumb>
                        </Switch.Control>
                    </>
                )}
            </Switch>
        </div>
    );
}