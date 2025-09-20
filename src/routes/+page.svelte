<script lang="ts">
  import { testQuery } from "./test.remote";

  async function callTest() {
    const res = await testQuery({}).catch(() => null);
    alert("rececived via rpc: " + res);
  }
</script>

<button onclick={() => callTest()}>click me</button>
