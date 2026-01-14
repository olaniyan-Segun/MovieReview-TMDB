import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { definePreset } from '@primevue/themes';

import PrimeVue from "primevue/config";
import 'primeicons/primeicons.css';

import Nora from "@primevue/themes/nora"
import Aura from "@primevue/themes/aura"

import Menubar from 'primevue/menubar';
import Skeleton from 'primevue/skeleton';
import { Carousel } from 'primevue'
import AutoComplete from 'primevue/autocomplete'
import InputText from 'primevue/inputtext';
import Paginator from 'primevue/paginator';
import MultiSelect from 'primevue/multiselect';
import Dropdown from 'primevue/dropdown';


const app = createApp(App)
app.use(createPinia())
app.use(router)

app.component('Menubar', Menubar);
app.component('Skeleton', Skeleton);
app.component('AutoComplete', AutoComplete);
app.component('InputText', InputText);
app.component('Paginator', Paginator);
app.component('MultiSelect', MultiSelect);
app.component('Dropdown', Dropdown);

const MyPreset = definePreset(Nora, {
    semantic: {
        transitionDuration: "0s",
        focusRing: {
            width: "2px",
            style: "solid",
            color: "{primary.color}",
            offset: "2px",
            shadow: "none"
        },
        disabledOpacity: "0.6",
        iconSize: "1rem",
        anchorGutter: "0",
        primary: {
            50: '{rose.50}',
            100: '{rose.100}',
            200: '{rose.200}',
            300: '{rose.300}',
            400: '{rose.400}',
            500: '{rose.500}',
            600: '{rose.600}',
            700: '{rose.700}',
            800: '{rose.800}',
            900: '{rose.900}',
            950: '{rose.950}'
        },
        formField: {
            paddingX: "0.75rem",
            paddingY: "0.5rem",
            sm: {
                fontSize: "0.875rem",
                paddingX: "0.625rem",
                paddingY: "0.375rem"
            },
            lg: {
                fontSize: "1.125rem",
                paddingX: "0.875rem",
                paddingY: "0.625rem"
            },
            borderRadius: "{border.radius.xs}",
            focusRing: {
                width: "2px",
                style: "solid",
                color: "{primary.color}",
                offset: "-1px",
                shadow: "none"
            },
            transitionDuration: "{transition.duration}"
        },
        list: {
            padding: "0.125rem 0",
            gap: "0",
            header: {
                padding: "0.5rem 0.75rem 0.375rem 0.75rem"
            },
            option: {
                padding: "0.5rem 0.75rem",
                borderRadius: "0"
            },
            optionGroup: {
                padding: "0.5rem 0.75rem",
                fontWeight: "700"
            }
        },
        content: {
            borderRadius: "{border.radius.xs}"
        },
        mask: {
            transitionDuration: "0.15s"
        },
        navigation: {
            list: {
                padding: "0.125rem 0",
                gap: "0"
            },
            item: {
                padding: "0.5rem 0.75rem",
                borderRadius: "0",
                gap: "0.5rem"
            },
            submenuLabel: {
                padding: "0.5rem 0.75rem",
                fontWeight: "700"
            },
            submenuIcon: {
                size: "0.875rem"
            }
        },
        overlay: {
            select: {
                borderRadius: "{border.radius.xs}",
                shadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)"
            },
            popover: {
                borderRadius: "{border.radius.xs}",
                padding: "0.75rem",
                shadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)"
            },
            modal: {
                borderRadius: "{border.radius.xs}",
                padding: "1.25rem",
                shadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)"
            },
            navigation: {
                shadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)"
            }
        },
        colorScheme: {
            light: {
                surface: {
                    0: "#ffffff",
                    50: "#f8fafc",
                    100: "#f1f5f9",
                    200: "#e2e8f0",
                    300: "#cbd5e1",
                    400: "#94a3b8",
                    500: "#64748b",
                    600: "#475569",
                    700: "#334155",
                    800: "#1e293b",
                    900: "#0f172a",
                    950: "#020617"
                },
                primary: {
                    color: "{primary.600}",
                    contrastColor: "#ffffff",
                    hoverColor: "{primary.700}",
                    activeColor: "{primary.800}"
                },
                highlight: {
                    background: "{primary.600}",
                    focusBackground: "{primary.700}",
                    color: "#ffffff",
                    focusColor: "#ffffff"
                },
                mask: {
                    background: "rgba(0,0,0,0.4)",
                    color: "{surface.200}"
                },
                formField: {
                    background: "{surface.0}",
                    disabledBackground: "{surface.300}",
                    filledBackground: "{surface.100}",
                    filledHoverBackground: "{surface.100}",
                    filledFocusBackground: "{surface.100}",
                    borderColor: "{surface.500}",
                    hoverBorderColor: "{surface.500}",
                    focusBorderColor: "{surface.500}",
                    invalidBorderColor: "{red.500}",
                    color: "{surface.900}",
                    disabledColor: "{surface.600}",
                    placeholderColor: "{surface.600}",
                    invalidPlaceholderColor: "{red.600}",
                    floatLabelColor: "{surface.600}",
                    floatLabelFocusColor: "{primary.color}",
                    floatLabelActiveColor: "{surface.600}",
                    floatLabelInvalidColor: "{form.field.invalid.placeholder.color}",
                    iconColor: "{surface.900}",
                    shadow: "none"
                },
                text: {
                    color: "{surface.0}",
                    hoverColor: "{surface.0}",
                    mutedColor: "{surface.600}",
                    hoverMutedColor: "{surface.700}"
                },
                content: {
                    background: "{surface.0}",
                    hoverBackground: "{surface.200}",
                    borderColor: "{surface.400}",
                    color: "{text.color}",
                    hoverColor: "{text.hover.color}"
                },
                overlay: {
                    select: {
                        background: "{surface.0}",
                        borderColor: "transparent",
                        color: "{text.color}"
                    },
                    popover: {
                        background: "{surface.0}",
                        borderColor: "transparent",
                        color: "{text.color}"
                    },
                    modal: {
                        background: "{surface.0}",
                        borderColor: "transparent",
                        color: "{text.color}"
                    }
                },
                list: {
                    option: {
                        focusBackground: "{surface.200}",
                        selectedBackground: "{highlight.background}",
                        selectedFocusBackground: "{highlight.focus.background}",
                        color: "{text.color}",
                        focusColor: "{text.hover.color}",
                        selectedColor: "{highlight.color}",
                        selectedFocusColor: "{highlight.focus.color}",
                        icon: {
                            color: "{text.muted.color}",
                            focusColor: "{text.hover.muted.color}"
                        }
                    },
                    optionGroup: {
                        background: "transparent",
                        color: "{text.color}"
                    }
                },
                navigation: {
                    item: {
                        focusBackground: "{primary.color}",
                        activeBackground: "{surface.200}",
                        color: "{text.color}",
                        focusColor: "{primary.contrast.color}",
                        activeColor: "{text.hover.color}",
                        icon: {
                            color: "{text.muted.color}",
                            focusColor: "{primary.contrast.color}",
                            activeColor: "{text.hover.muted.color}"
                        }
                    },
                    submenuLabel: {
                        background: "transparent",
                        color: "{text.color}"
                    },
                    submenuIcon: {
                        color: "{text.muted.color}",
                        focusColor: "{primary.contrast.color}",
                        activeColor: "{text.hover.muted.color}"
                    }
                }
            },
            dark: {
                surface: {
                    50: "{stone.50}",
                    100: "{stone.100}",
                    200: "{stone.200}",
                    300: "{stone.300}",
                    400: "{stone.400}",
                    500: "{stone.500}",
                    600: "{stone.600}",
                    700: "{stone.700}",
                    800: "{stone.800}",
                    900: "{stone.900}",
                    950: "{stone.950}"
                },
                primary: {
                    color: "{primary.500}",
                    contrastColor: "{surface.0}",
                    hoverColor: "{primary.400}",
                    activeColor: "{primary.300}"
                },
                highlight: {
                    background: "{primary.500}",
                    focusBackground: "{primary.400}",
                    color: "{surface.950}",
                    focusColor: "{surface.950}"
                },
                mask: {
                    background: "rgba(0,0,0,0.6)",
                    color: "{surface.200}"
                },
                formField: {
                    background: "{surface.950}",
                    disabledBackground: "{surface.700}",
                    filledBackground: "{surface.800}",
                    filledHoverBackground: "{surface.800}",
                    filledFocusBackground: "{surface.800}",
                    borderColor: "{surface.500}",
                    hoverBorderColor: "{surface.500}",
                    focusBorderColor: "{surface.500}",
                    invalidBorderColor: "{red.400}",
                    color: "{surface.0}",
                    disabledColor: "{surface.400}",
                    placeholderColor: "{surface.400}",
                    invalidPlaceholderColor: "{red.400}",
                    floatLabelColor: "{surface.400}",
                    floatLabelFocusColor: "{primary.color}",
                    floatLabelActiveColor: "{surface.400}",
                    floatLabelInvalidColor: "{form.field.invalid.placeholder.color}",
                    iconColor: "{surface.0}",
                    shadow: "none"
                },
                text: {
                    color: "{surface.0}",
                    hoverColor: "{surface.0}",
                    mutedColor: "{surface.400}",
                    hoverMutedColor: "{surface.300}"
                },
                content: {
                    background: "{surface.900}",
                    hoverBackground: "{surface.700}",
                    borderColor: "{surface.500}",
                    color: "{text.color}",
                    hoverColor: "{text.hover.color}"
                },
                overlay: {
                    select: {
                        background: "{surface.900}",
                        borderColor: "{surface.700}",
                        color: "{text.color}"
                    },
                    popover: {
                        background: "{surface.900}",
                        borderColor: "{surface.700}",
                        color: "{text.color}"
                    },
                    modal: {
                        background: "{surface.900}",
                        borderColor: "{surface.700}",
                        color: "{text.color}"
                    }
                },
                list: {
                    option: {
                        focusBackground: "{surface.700}",
                        selectedBackground: "{highlight.background}",
                        selectedFocusBackground: "{highlight.focus.background}",
                        color: "{text.color}",
                        focusColor: "{text.hover.color}",
                        selectedColor: "{highlight.color}",
                        selectedFocusColor: "{highlight.focus.color}",
                        icon: {
                            color: "{text.muted.color}",
                            focusColor: "{text.hover.muted.color}"
                        }
                    },
                    optionGroup: {
                        background: "transparent",
                        color: "{text.color}"
                    }
                },
                navigation: {
                    item: {
                        focusBackground: "{primary.color}",
                        activeBackground: "{surface.700}",
                        color: "{text.color}",
                        focusColor: "{primary.contrast.color}",
                        activeColor: "{text.color}",
                        icon: {
                            color: "{text.muted.color}",
                            focusColor: "{primary.contrast.color}",
                            activeColor: "{text.hover.muted.color}"
                        }
                    },
                    submenuLabel: {
                        background: "transparent",
                        color: "{text.color}"
                    },
                    submenuIcon: {
                        color: "{text.muted.color}",
                        focusColor: "{primary.contrast.color}",
                        activeColor: "{text.hover.muted.color}"
                    }
                }
            }
        },
        components: {
            tabs: {
                tab: {
                    background: '#0000'
                }
            }
        }
    },
});

app.use(PrimeVue, {
    // Default theme configuration
    theme: {
        preset: MyPreset,
        options: {
            prefix: 'p',
            darkModeSelector: '.my-app-dark',
            cssLayer: false
        }
    }
 });

app.mount('#app')
