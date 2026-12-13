<!-- A build's part, as the tests give one: it shows the language it was given. -->
<script lang="ts">
    import type { PartProps } from "$ui";

    let { language }: PartProps = $props();
</script>

<span data-part={language}></span>
